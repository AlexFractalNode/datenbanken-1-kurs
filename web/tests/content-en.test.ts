import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  extractPitfalls,
  formatSourceNote,
  getDiagram,
  getDoc,
  getDocDiagram,
  getExams,
  getOverview,
  getTopic,
  getTopics,
} from '../src/lib/content';

const OK = resolve('tests/fixtures/content_ok');
const EMPTY = resolve('tests/fixtures/content_empty');

describe('English content (#6)', () => {
  it('takes the topic titles from the English summaries and falls back to German', () => {
    const topics = getTopics(OK, 'en');
    expect(topics.map((t) => [t.id, t.title])).toEqual([
      ['t01', 'Grundlagen & Begriffe'],
      ['t04', 'ER Modeling'],
    ]);
    expect(getTopics(OK).map((t) => t.title)).toEqual(['Grundlagen & Begriffe', 'ER-Modellierung']);
    // the German list is not changed by the English one (shared cache)
    expect(getTopics(OK, 'de')[1].title).toBe('ER-Modellierung');
  });

  it('marks topics without English summary and summaries with `translation: pending` as pending', () => {
    const t04 = getTopic('t04', OK, 'en');
    expect(t04.pending).toBe(true);
    expect(t04.topic.title).toBe('ER Modeling');
    expect(t04.summary?.lang).toBe('en');
    expect(t04.cards.map((c) => c.id)).toEqual(['t04-c001', 't04-c002']);
    expect(t04.quiz.map((q) => q.id)).toEqual(['t04-q001']);
    expect(t04.sqlTasks.map((s) => s.id)).toEqual(['t04-s001']);
    expect(t04.pitfalls).toContain('Cardinality swapped');
    expect(getTopic('t01', OK, 'en')).toMatchObject({ pending: true, summary: null, cards: [] });
    expect(getTopic('t04', OK).pending).toBe(false);
    expect(getTopic('t04', OK, 'de').cards).toHaveLength(3);
  });

  it('reads English diagrams and falls back to the German file of the same name', () => {
    expect(getDiagram('t04', 'beziehung', OK, 'en')).toContain('Customer places order');
    expect(getDiagram('t04', 'beziehung', OK)).toContain('Kunde gibt Bestellung auf');
    expect(getDiagram('t04', 'entitaet', OK, 'en')).toContain('Kunde');
    expect(() => getDiagram('t04', 'fehlt', OK, 'en')).toThrow(/not found/);
  });

  it('counts English items and the pending state in the overview', () => {
    const t04 = getOverview(OK, 'en').find((o) => o.topic.id === 't04')!;
    expect(t04).toMatchObject({ pending: true, hasSummary: true, counts: { cards: 2, quiz: 1, tasks: 2, sqlTasks: 1 } });
    expect(t04.topic.title).toBe('ER Modeling');
    expect(getOverview(OK).find((o) => o.topic.id === 't04')!.pending).toBe(false);
  });

  it('has an English exam for every German exam; missing files become pending stubs', () => {
    const [e01] = getExams(OK, 'en');
    expect(e01).toMatchObject({ id: 'e01', slug: 'exam-01', title: 'Mock exam 1', pending: false });
    expect(e01.tasks.map((t) => t.id)).toEqual(['e01-p001']);
    const [stub] = getExams(EMPTY, 'en');
    expect(stub).toBeUndefined();
    expect(getExams(OK)[0]).toMatchObject({ title: 'Probeklausur 1', pending: false });
  });

  it('reads English course documents and returns null for missing ones', () => {
    expect(getDoc('cheatsheet', OK, 'en')).toMatchObject({ lang: 'en', heading: 'Cheat sheet test course' });
    expect(getDoc('spickzettel', OK, 'en')).toBeNull();
    expect(getDoc('cheatsheet', OK)).toMatchObject({ lang: 'de' });
    // document diagrams fall back to German as well
    expect(getDocDiagram('notation', OK, 'en')).toContain('Chen-Notation im Cheatsheet');
  });

  it('splits the English pitfalls section off a summary', () => {
    const md = '## What\n\nText\n\n## Common mistakes\n\n- one\n\n## More\n\nx';
    expect(extractPitfalls(md, 'en')).toEqual({ body: '## What\n\nText\n\n## More\n\nx', pitfalls: '- one' });
    expect(extractPitfalls(md).pitfalls).toBeNull();
  });

  it('formats the source note in English', () => {
    const [source] = getTopic('t04', OK, 'en').summary!.resolvedSources;
    expect(formatSourceNote(source, 'en')).toBe('Based on: Entity-Relationship-Modell (CC BY-SA 4.0), Abschnitt Grundbegriffe');
    expect(formatSourceNote(source)).toMatch(/^Basiert auf:/);
  });
});
