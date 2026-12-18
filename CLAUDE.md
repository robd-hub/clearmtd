# CLAUDE.md

Instructions for Claude Code in the MTDbadger repo. The shared rules for all coding agents are in `AGENTS.md`, imported below, so this file only adds Claude-specific notes. Do not repeat or contradict `AGENTS.md` here; change the rule there instead.

@AGENTS.md

## Claude Code notes

- Read `HANDOVER.md` at the start of a session for project context, deployment and open work.
- Before you finish, run `npm run lint`, `npm run typecheck` (after `npx next typegen` on a fresh clone) and `npm run build`, and report any failure with its output.
- When you check provider prices or HMRC status on the web, record the exact provider page you used in `sources` and the date you checked it. If a page will not load, say so and leave the figure as "Check provider site"; do not fill it in from memory or a third-party site.
- `next dev` may re-add the Next.js block at the top of `AGENTS.md`. Leave that block in place.
- Never run `vercel deploy` or promote a deployment yourself unless the owner asks for that specific deployment. A merge to `main` goes live by itself, so no promote is needed after a merge.
