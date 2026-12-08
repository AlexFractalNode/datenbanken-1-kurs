// Render content/<lang>/topics/<tNN-…>/diagrams/*.dot to SVG (used by anki_export and pdf --diagrams):
// German diagrams go to dist/diagrams/<tNN>/<name>.svg, other languages to dist/diagrams/<lang>/<tNN>/<name>.svg,
// so an English diagram never overwrites the German one of the same name (#6).
//
//   node tools/render_diagrams.mjs [--root .] [--out dist/diagrams]
//
// @viz-js/viz is resolved from web/node_modules (run `npm ci` in web/ first).
// Exit code 1 if a DOT file is invalid or the dependency is unavailable.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
function opt(name, dflt) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : dflt;
}
const root = resolve(opt('--root', '.'));
const out = resolve(opt('--out', 'dist/diagrams'));

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const content = join(root, 'content');
const jobs = [];
if (existsSync(content)) {
  for (const file of walk(content)) {
    if (!file.endsWith('.dot')) continue;
    const parts = file.split(/[\\/]/);
    if (parts[parts.length - 2] !== 'diagrams') continue;
    const topicDir = parts[parts.length - 3];
    const m = /^(t(?:0[1-9]|1[0-4]))(?:-|$)/.exec(topicDir);
    if (!m) {
      console.error(`render_diagrams: skipping ${file} (topic dir "${topicDir}" has no tNN prefix)`);
      continue;
    }
    // content/<lang>/…: the first directory below content/
    const lang = relative(content, file).split(/[\\/]/)[0];
    jobs.push({ file, tid: m[1], name: basename(file, '.dot'), dir: lang === 'de' ? m[1] : join(lang, m[1]) });
  }
}

let viz;
try {
  const entry = join(root, 'web', 'node_modules', '@viz-js', 'viz', 'dist', 'viz.js');
  const mod = await import(pathToFileURL(entry).href);
  viz = await mod.instance();
} catch (err) {
  console.error(`render_diagrams: cannot load @viz-js/viz (run "npm ci" in web/): ${err.message}`);
  process.exit(1);
}

let failed = 0;
for (const j of jobs) {
  const res = viz.render(readFileSync(j.file, 'utf8'), { format: 'svg', engine: 'dot' });
  if (res.status !== 'success') {
    failed++;
    console.error(`render_diagrams: ${j.file}: ${res.errors.map((e) => e.message.trim()).join('; ')}`);
    continue;
  }
  const dir = join(out, j.dir);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${j.name}.svg`), res.output);
}
console.log(`render_diagrams: ${jobs.length - failed}/${jobs.length} diagrams -> ${out}`);
process.exit(failed ? 1 : 0);
