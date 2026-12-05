# NOTES.md — working notes for the Effect's Cache workspace

## Teaching preferences (session 1)

- Sittings: ~20-30 min. One lesson, one tangible win.
- Feedback loop: runnable `npx tsx` snippet with printed expected output, then a short in-page quiz.
- User confirmed the mission's prior-knowledge line verbatim: TS/React solid, Effect = copy-paste level,
  no Layers/Context/Ref-vs-SynchronizedRef experience. Explain vocab explicitly; cite everything.

## Conventions adopted in this workspace

- Lessons: `lessons/NNNN-dash-case-name.html`, self-contained, link `assets/lesson.css` and
  `assets/quiz.js`, link reference docs via HTML anchors, and recommend a primary source.
- Runnable lab files live in `lessons/snippets/NNNN-*.ts` and must run from repo root with
  `npx tsx <path>`; real output is pasted into the lesson verbatim.
- Quiz options are built to be equal length and word count, with the correct position varied across
  questions (verified with a length check before publishing).
- Source citations use the local clone (`.repos/effect`, currently at `f649b6d`) plus a GitHub permalink
  at the same commit, so links stay stable.

## Environment notes

- Web search in this environment returned HTTP 402 on session 1 — rely on the local clone and the
  installed package instead.
- `effect@4.2.0` is installed in `learnings/node_modules`; `tsx` is in devDependencies.