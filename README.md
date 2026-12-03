# learnings

Teaching workspaces for learning libraries and codebases, built with the
[`/teach`](https://www.aihero.dev/skills-teach) skill. Each subdirectory is one
standing course: a mission, vetted sources, self-contained HTML lessons, and
records of what's been learned. Lessons are hosted on GitHub Pages, so they're
readable anywhere — including on a phone.

## Layout

| Path | What it holds |
| --- | --- |
| `effect/` | Current course: Effect v4 for real work in my-cv-tan |
| `.repos/` | Source clones — gitignored, never pushed; `git pull` to update |
| `node_modules/` | Packages installed for their docs and for running lesson snippets |

## Repo maintenance

- New topic = new workspace folder; seed `MISSION.md` + `RESOURCES.md` before the
  first `/teach` session, and run the skill from that folder
- Clone a source repo into `.repos/` when source-level truth matters
- `npm i <pkg>@<version>` when a package ships its own docs inside
  `node_modules/<pkg>`; commit `package.json` + `package-lock.json` so the
  knowledge source set stays reproducible
- After each lesson: commit and push; the Pages site refreshes on its own
- Run lesson snippets with `npx tsx <file>` from the repo root

## Reading

Lessons live at `<workspace>/lessons/*.html` and are served at
`https://remi-k-work.github.io/learnings/`.