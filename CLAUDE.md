# CLAUDE.md — Horizon Softech website rebuild

Guidance for Claude Code and the Horizon agent team working in this repository.

## What this is

A ground-up rebuild of https://horizonsoftech.net/ to reposition Horizon Softech as an enterprise consulting firm that is now AI-first. The old site is WordPress 4.1 with a 2014 copyright and query-string URLs. Nothing from it is reused except confirmed company facts and real client history.

- Kickoff plan (audit, the August 2026 attempt, assumptions, 35 discovery questions, options, timeline, risks, decisions): Claude Doc "Horizon Softech Website Revamp Kickoff" — https://claude.ai/artifact/Q8qGyex81p6QZ2U5WfZzJj
- Sponsor and final authority: Varun (the user)
- Proposed dates, not yet accepted: discovery answers 2026-12-01, Gate 1 scope 2026-12-04, Gate 2 design 2026-12-18, build 2027-01-04 to 2027-02-05, Gate 3 go/no-go 2027-02-09, launch 2027-02-16. No deploys 2026-12-24 to 2027-01-03.

## State on 2026-11-23

Setup only. This folder holds the agent team, these rules, and the backlog. **There is no application code yet.** The scaffold (HS-008) waits on three things: the sponsor's answer on reusing the August work (kickoff question 1), the design direction (question 14), and free disk space on this machine.

The August 2026 attempt lives outside this folder at `~/Horizon Softech/website` (GitHub `dev-horizonsoftech/website`, 8 commits, stalled 2026-08-04). Read it for copy and the service list. Do not copy its code in without a ticket.

## Agent rules — read before doing anything

1. **Nothing is built without a ticket.** Tickets are `HS-###` in `docs/backlog.md` (GitHub Issues once a remote exists). hs-tpm writes them.
2. **Check before building.** Look in `src/components/sections/` and `src/content/` before creating anything. Never create a parallel implementation.
3. **No complexity that was not asked for.** A page is a page. A fix is a fix. No speculative abstractions.
4. **Content never lives in components.** All copy, company facts, services, jobs, and clients come from `src/content/*.ts`. Company facts only from `src/content/company.ts`.
5. **The design system is law.** It does not exist yet; hs-cdo defines it at Gate 2 and writes the spec to `docs/design/`. After that, tokens in `src/app/globals.css` are the only source of color, type, spacing, radius, and motion. No inline hex codes. hs-cdo changes tokens; nobody else.
6. **Every SDE job ends with a PR; every PR gets hs-qa.** No exceptions, no "small change" shortcuts.
7. **Blast-radius files** (`src/app/layout.tsx`, `src/app/globals.css`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/content/company.ts`, `src/lib/metadata.ts`): one ticket at a time, and the plan lists what else changes.
8. **Standalone.** This site references no other company's site and borrows nothing from one. Do not copy tokens, fonts, components, shaders, copy, imagery, addresses or structured data from any other project on this machine, and never link out to another company's site. Tooling and test patterns may be written fresh in the same style.
9. **No unverifiable claims.** No invented awards, logos, numbers or superlatives. An unconfirmed fact carries a `confirm` note in content and does not ship.
10. **Commit and push only when the sponsor says so.**

## Agent team and pipeline

Defined in `.claude/agents/`. Each has its own memory in `.claude/agent-memory/<name>/`.

```
hs-pm → hs-cmo → hs-cdo → hs-tpm → hs-sde → hs-qa
```

| Agent | Owns | Blocks on |
|---|---|---|
| `hs-pm` | Page requirements (PRDs), scope, success metrics | Open discovery questions |
| `hs-cmo` | Positioning, message hierarchy, copy direction, proof strategy | Unconfirmed proof assets |
| `hs-cdo` | Design system, page design, visual approval | Nothing visual ships without a green signal |
| `hs-tpm` | Tickets, sprints, status, gate dates | Missing design approval |
| `hs-sde` | Implementation, tests, PRs | Checkpoint triggers in its definition |
| `hs-qa` | Review and gate on every PR | P0/P1 hard block |

Each stage is blocking. A "Not approved" from hs-cdo or a P0/P1 from hs-qa stops the chain and surfaces to the sponsor.

Slack and Linear are optional in this repo. Agents post to Slack only if `SLACK_BOT_TOKEN` and `SLACK_CHANNEL_ID` exist in `.env.local`; otherwise they report in chat.

## Stack decisions (proposed until Gate 1)

- Next.js App Router, React 19, TypeScript strict. Server Components by default; client components only where interaction needs them.
- Tailwind CSS v4 with tokens in `src/app/globals.css`, shadcn/ui primitives.
- Animation: Motion (`motion/react`), transform and opacity only, reduced-motion respected.
- Content: typed objects in `src/content/*.ts` now; Sanity CMS in a later phase, so keep shapes flat and serializable.
- Forms: server actions in `src/app/actions/` with Zod. The email delivery route is an open sponsor decision (kickoff question 30); add no mail dependency before it is made.
- Tests: Vitest, Playwright with axe, Lighthouse budget.
- Hosting: Vercel, preview per PR, Node 24 runtime. The account is an open decision (question 32).
- Source control: GitHub, feature branches `hs-<ticket>-<slug>`, Conventional Commits, PRs to `main`. The repository owner is an open decision (question 31). No remote is configured.

## Environment

- The default `node` on this machine is too old for current Next.js. Prefix shells with `export PATH=/opt/homebrew/bin:$PATH`. npm is the package manager.
- `dev` and `start` will use port 4500; ports 3000 and 3100 are taken on this machine.
- A fresh install with a build needs about 1.5 GB. Check `df -h ~` before installing or spawning parallel worktrees.

## Quality bar (every PR)

- `npm run lint && npm run typecheck && npm run build` clean; no `any`, no `console.log`, no `@ts-ignore`
- Lighthouse mobile performance 90+, LCP under 2.5s
- WCAG 2.2 AA: one `h1`, logical headings, visible focus rings, 4.5:1 contrast, keyboard-reachable nav and dialogs
- Every image has `alt`; every page has metadata; every async surface has loading, error, empty states
- 375px layout checked, no horizontal scroll

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. Route only to skills in the session's available-skills list; answer directly for quick questions or small scoped edits.

- Product ideas/brainstorming → invoke /office-hours
- QA/testing site behavior → invoke /qa-only
- Visual polish → invoke /design-review
