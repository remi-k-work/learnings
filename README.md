# learnings

Teaching workspaces for learning libraries and codebases. Each subdirectory is one
course — a mission, a vetted source set, self-contained HTML lessons, and records
of what's been learned — built by the [teach](https://www.aihero.dev/skills-teach)
skill running inside an agent (OpenCode), not by hand.

## Layout

- `effect/` — current course: Effect's Cache (the agent is setting up the mission)
- `.repos/` + `node_modules/` — source clones and installed packages used to ground
  lessons and run their snippets (`npx tsx <file>` from the repo root); both gitignored
- `.agents/skills/teach/` — the pinned skill that builds each workspace

## How a course grows

1. A new topic means a new subdirectory; the agent interviews you and writes
   `MISSION.md`, `RESOURCES.md`, and `learning-records/` itself
2. Each session adds `lessons/NNNN-*.html`, reusable `assets/`, and `reference/`
   cheat sheets
3. You commit and push; the lessons are then readable on GitHub Pages at
   <https://remi-k-work.github.io/learnings/> — anywhere, including a phone