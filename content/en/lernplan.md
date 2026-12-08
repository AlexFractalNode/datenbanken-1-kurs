---
title: Twelve-Week Study Plan (relative to the exam date T)
lang: en
status: draft
---

# Study Plan

**Assumptions:** T is your exam date. The plan runs from T−12 to T and needs about 6–8 hours per week. Shift blocks if the date is closer or further away. It makes no statement about what is tested or how much anything counts.

## Formats in the course

| Format | What for | Rhythm |
|---|---|---|
| **Cards (FSRS)** | terms, rules, short questions; review intervals are calculated | 10–20 min daily, never skip |
| **Quiz** | test understanding, uncover typical misconceptions | after each topic |
| **Tasks** | paper exercises (modeling, normalizing, algebra) by hand | 1–2 per topic, with a time limit |
| **Playground** | try out SQL and check tasks (PGlite in the browser) | several times a week in the SQL weeks |
| **Mock exams e01, e02** | test time, procedure and gaps under exam conditions | once each, without interruption |

Note on the Playground: it runs on PostgreSQL. Where the dialects differ, read the dialect notes on Firebird 3 in the SQL topics and in the cheat sheet.

## Weekly plan

| Week | Focus | Cards / quiz | Tasks / Playground |
|---|---|---|---|
| **T−12** | t01 Fundamentals, t02 Database models & architecture | Start cards t01, t02; quiz t01, t02 | Tasks t01, t02 |
| **T−11** | t03 Development process, t04 ER modeling (part 1: building blocks, keys, Chen) | Cards t03, t04; quiz t03 | Tasks t03; draw a first ER design from a text |
| **T−10** | t04 ER modeling (part 2: (min,max), weak, recursive, generalization, time) | Quiz t04 | Tasks t04; convert cardinalities in both directions |
| **T−9** | t05 Relational model & integrity, t06 part 1 (entity types, 1:1, 1:n, m:n, ternary, recursive) | Cards t05, t06; quiz t05 | Tasks t05; derive tables from your own ER diagrams |
| **T−8** | t06 part 2 (generalization with three variants, weak types, creation order), t07 Normalization | Quiz t06, t07; cards t07 | Tasks t06; tasks t07 up to 3NF, check decompositions for losslessness |
| **T−7** | t08 Relational algebra | Cards t08; quiz t08 | Tasks t08 by hand; draw expressions as operator trees |
| **T−6** | t09 SQL basics & DDL | Cards t09; quiz t09 | Tasks t09; create your own tables in the Playground |
| **T−5** | t10 SQL DQL (part 1: filters, NULL, aggregates, joins) | Cards t10; quiz t10 | SQL tasks in the Playground, 3–4 daily |
| **T−4** | t10 SQL DQL (part 2: subqueries, set operations, order of evaluation), t11 SQL DML | Quiz t10, t11 | SQL tasks t10, t11; practice FB3 substitutes for INTERSECT/EXCEPT |
| **T−3** | t12 Views, triggers, procedures, indexes; t13 Application access & security | Cards t12, t13; quiz t12, t13 | Tasks t12, t13; views in the Playground; triggers, procedures and GRANT on paper in FB3 syntax |
| **T−2** | **Mock exam e01** under exam conditions, then review | Cards: go deeper into your error topics | Start a mistake list; draft the crib sheet (see crib sheet list) |
| **T−1** | Close the gaps from e01; **mock exam e02**, then review | Cards daily, quiz on error topics | Test the crib sheet against e02 and shorten it |
| **T** | Exam week | Cards only lightly, only what is due | Nothing new. Prepare your sheet, documents and travel, get enough sleep |

## Rules for every week

1. **Cards first.** Work through what is due before starting anything new. If you let cards pile up, you lose the spacing effect.
2. **Paper first, then Playground.** Write SQL by hand first, then check it in the Playground and understand the difference.
3. **Keep a mistake list.** Every mistake from quizzes, tasks and mock exams goes on the list with a one-line explanation. Your crib sheet grows out of it.
4. **Take mock exams seriously.** Stick to the time limit, use no aids except those you would also have on day T, then work through the model solution.
5. **Plan a buffer.** If you lose a week, push t12/t13 back and first cut the parts that the course marks as going further or outlook (e.g. attribute closure, Armstrong's axioms, 4NF).
6. **Bonus topic only if you have spare time.** t14 (NoSQL Outlook) is an optional outlook beyond the required material and does not appear in the mock exams. Do not plan it into the twelve weeks; take it on if there is time left after the dress rehearsal.
