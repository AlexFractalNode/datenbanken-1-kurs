/**
 * Page side of the playground database. PostgreSQL (PGlite, `pg-core.ts`) runs in a Web Worker
 * (`pg.worker.ts`), so an endless statement cannot freeze the tab: every call has a timeout
 * (QUERY_TIMEOUT_MS). When it expires, the worker is terminated and a new one is built from schema +
 * seed, like `tools/pglite-runner.mjs` does with its worker threads; the call reports
 * QUERY_TIMEOUT_ERROR. A crashed worker is replaced the same way.
 *
 * Calls run one after the other; a queued call only starts its timeout once it is sent. Unit tests
 * (no `Worker` in Node/happy-dom) pass `spawn` with the same host running in-process.
 */
import { ui, type Lang } from './i18n';
import { de } from './i18n/de';
import type { CheckJob, CheckRun, Database, DbSource, RunResult } from './pg-core';
import type { HostRequest, HostResponse } from './pg-host';

export { TRANSACTION_BLOCKED, transactionControl } from './pg-core';
export type { CheckJob, CheckRun, Database, DbSource, RunResult } from './pg-core';

export const QUERY_TIMEOUT_MS = 10_000;

export const QUERY_TIMEOUT_ERROR = de.engine.timeout(QUERY_TIMEOUT_MS / 1000);

export const WORKER_CRASH_ERROR = de.engine.workerCrash;

export const NO_WORKER_ERROR = de.engine.noWorker;

/**
 * The engine reports in German (the messages travel through the worker as plain text). This maps the
 * engine's own messages to the page language; messages from PostgreSQL itself stay as they are.
 */
export function localizeEngineError(message: string, lang: Lang): string {
  if (lang === 'de') return message;
  const src = de.engine;
  const t = ui(lang).engine;
  const fixed: [string, string][] = [
    [src.transactionBlocked, t.transactionBlocked],
    [src.rebuiltAfterTransactionEnd, t.rebuiltAfterTransactionEnd],
    [QUERY_TIMEOUT_ERROR, t.timeout(QUERY_TIMEOUT_MS / 1000)],
    [src.workerCrash, t.workerCrash],
    [src.noWorker, t.noWorker],
    [src.notOpen, t.notOpen],
  ];
  for (const [from, to] of fixed) if (message === from) return to;
  const [brokenBefore, brokenAfter] = src.checkDbBroken('\u0000').split('\u0000');
  if (message.startsWith(brokenBefore) && message.endsWith(brokenAfter)) {
    return t.checkDbBroken(message.slice(brokenBefore.length, message.length - brokenAfter.length));
  }
  for (const key of ['checkDb', 'buildFailed'] as const) {
    const prefix = src[key]('');
    if (message.startsWith(prefix)) return t[key](message.slice(prefix.length));
  }
  return message;
}

/** The part of the Web Worker API the client uses (tests pass a stand-in). */
export interface WorkerLike {
  postMessage(msg: HostRequest): void;
  terminate(): void;
  onmessage: ((event: { data: HostResponse }) => void) | null;
  onerror: ((event: unknown) => void) | null;
}

export interface EngineOptions {
  /** Creates the worker; default: a module Web Worker running `pg.worker.ts`. */
  spawn?: () => WorkerLike | Promise<WorkerLike>;
  timeoutMs?: number;
}

type Request = HostRequest extends infer R ? (R extends { id: number } ? Omit<R, 'id'> : never) : never;
type Outcome = { ok: true; value: unknown } | { ok: false; error: string; fatal: boolean };

interface Conn {
  worker: WorkerLike;
  pending: Map<number, (out: Outcome) => void>;
  dead: boolean;
}

const PROBE_DONE = new Error('module worker probe');

/**
 * True if the browser knows module workers. A browser without them either throws for `type: 'module'` or
 * never reads the option and would start the (ES module) script as a classic worker, where it fails with a
 * misleading crash. The probe reads which happens: a browser that reads `type` hits the getter, which
 * aborts the construction before a worker exists.
 */
function moduleWorkers(): boolean {
  if (typeof Worker === 'undefined') return false;
  let read = false;
  const probe = {
    get type(): 'module' {
      read = true;
      throw PROBE_DONE;
    },
  };
  try {
    (new Worker('data:,', probe as WorkerOptions) as Worker).terminate();
  } catch {
    // PROBE_DONE (type was read) or a refused URL in a browser that did not read it
  }
  return read;
}

/**
 * A module Web Worker. There is deliberately no in-process fallback in the page bundle: it would freeze
 * the tab on an endless statement and ship PGlite a second time.
 */
function defaultSpawn(): WorkerLike {
  if (!moduleWorkers()) throw new Error(NO_WORKER_ERROR);
  try {
    // Vite bundles the worker only if `new URL(…)` and literal options stand directly in `new Worker(…)`.
    return new Worker(new URL('./pg.worker.ts', import.meta.url), { type: 'module', name: 'pglite' }) as unknown as WorkerLike;
  } catch {
    throw new Error(NO_WORKER_ERROR);
  }
}

const EMPTY: RunResult = { cols: [], rows: [], error: null };
const CLOSED = 'Die Datenbank ist geschlossen.';
const errorText = (err: unknown): string => String((err as { message?: unknown })?.message ?? err);

/** Builds the database (schema + seed) in a worker. Rejects with the PostgreSQL message if a script fails. */
export async function openDatabase(source: DbSource, options: EngineOptions = {}): Promise<Database> {
  const spawn = options.spawn ?? defaultSpawn;
  const timeoutMs = options.timeoutMs ?? QUERY_TIMEOUT_MS;
  let nextId = 0;
  let closed = false;

  function kill(conn: Conn, error: string): void {
    if (conn.dead) return;
    conn.dead = true;
    conn.worker.terminate();
    for (const settle of conn.pending.values()) settle({ ok: false, error, fatal: true });
    conn.pending.clear();
  }

  function send(conn: Conn, req: Request, timeout: number): Promise<Outcome> {
    return new Promise((resolve) => {
      if (conn.dead) return resolve({ ok: false, error: WORKER_CRASH_ERROR, fatal: true });
      const id = (nextId += 1);
      let timer: ReturnType<typeof setTimeout> | undefined;
      conn.pending.set(id, (out) => {
        if (timer !== undefined) clearTimeout(timer);
        resolve(out);
      });
      if (timeout > 0) {
        timer = setTimeout(() => {
          conn.pending.delete(id);
          resolve({ ok: false, error: QUERY_TIMEOUT_ERROR, fatal: true });
          kill(conn, QUERY_TIMEOUT_ERROR);
        }, timeout);
      }
      conn.worker.postMessage({ id, ...req } as HostRequest);
    });
  }

  async function connect(): Promise<Conn> {
    const worker = await spawn();
    const conn: Conn = { worker, pending: new Map(), dead: false };
    worker.onmessage = ({ data }) => {
      const settle = conn.pending.get(data.id);
      if (!settle) return;
      conn.pending.delete(data.id);
      settle(data.ok ? { ok: true, value: data.value } : { ok: false, error: data.error, fatal: false });
    };
    worker.onerror = () => kill(conn, WORKER_CRASH_ERROR);
    // Building the database has no timeout: the first start also downloads 15 MB.
    const opened = await send(conn, { op: 'open', source }, 0);
    if (!opened.ok) {
      kill(conn, opened.error);
      throw new Error(opened.error);
    }
    return conn;
  }

  let conn: Promise<Conn> = connect();
  await conn;

  let chain: Promise<unknown> = Promise.resolve();
  function call(req: Request): Promise<Outcome> {
    const job = chain.then(async (): Promise<Outcome> => {
      if (closed) return { ok: false, error: CLOSED, fatal: false };
      let c: Conn | null = await conn.catch(() => null);
      if (!c || c.dead) {
        // the rebuild after a timeout or crash failed (or the worker died while idle): try again now
        conn = connect();
        try {
          c = await conn;
        } catch (err) {
          return { ok: false, error: errorText(err), fatal: false };
        }
      }
      const out = await send(c, req, timeoutMs);
      if (!out.ok && out.fatal && !closed) {
        // rebuild right away, so the next statement does not wait for the whole start
        conn = connect();
        conn.catch(() => undefined);
      }
      return out;
    });
    chain = job.catch(() => undefined);
    return job;
  }

  return {
    async run(sql) {
      const out = await call({ op: 'run', sql });
      return out.ok ? (out.value as RunResult) : { ...EMPTY, error: out.error };
    },
    async check(job: CheckJob) {
      const out = await call({ op: 'check', job });
      return out.ok ? (out.value as CheckRun) : { user: { ...EMPTY, error: out.error }, after: null };
    },
    async close() {
      closed = true;
      const c = await conn.catch(() => null);
      if (!c || c.dead) return;
      // Idle: let PGlite shut down cleanly. Busy (e.g. an endless statement): terminate right away.
      if (c.pending.size === 0) await send(c, { op: 'close' }, 2_000);
      kill(c, CLOSED);
    },
  };
}
