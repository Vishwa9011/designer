# Design stack — icons, motion, fonts (2026-09-28)

Approved by user in chat 2026-09-28. Source research: "25 Claude Design Tricks" guide + live checks of each library.

## Scope guardrails
- DO NOT TOUCH: `sandbox/pms-main`, `internal/stackzio-manager`, `internal/patient-management-system` (pending user confirmation), `clients/ezpr/landing-ez` (+ its copy `landing-ez-agents-md`).
- `landing-ez`: icons only, later, with its own plan shown to the user first.
- Never change `main`/current branches. All project fixes go on branch `chore/icon-cleanup` in a git worktree. No merge, no push, no dependency upgrades. Only additive deps (`lucide-react`, `@icons-pack/react-simple-icons`) where needed.
- Every fix is verified: typecheck + build pass, before/after screenshots of each changed surface, no visual regression beyond the icon swap.

## Icon rules
- One icon set per project. Default `lucide-react`. Alternate `@hugeicons/react` + `@hugeicons/core-free-icons` with `strokeWidth={2}`.
- Banned: `react-icons`, emoji used as UI icons, Claude-drawn inline SVG icons, credit-line libraries (Flaticon free, Lordicon free, useAnimations).
- Brand logos: `@icons-pack/react-simple-icons` (CC0 icons; nominative use only).
- Sizes: 16 / 20 / 24 px (`size-4 / size-5 / size-6`). Icon inherits `currentColor`.
- Allowed inline SVG: logos, illustrations, decorative shapes, spinners — kept in a named component, not mixed into UI icon slots.
- Motion icons: `lucide-animated` (shadcn registry copy-in, needs `motion`) for hover; `morphicons` for icon-to-icon morphs.

## Font presets (new projects; existing projects keep their fonts)
- Dashboard/admin: Geist + Geist Mono.
- Marketing/landing: Bricolage Grotesque headings + Geist body (alt: Clash Display + Satoshi, Fontshare ITF, via next/font/local).
- Premium (hotel, portfolio, editorial): Instrument Serif headings + Geist body (alt: Fraunces + Geist).
- ClearHost family keeps Outfit preset. Inter is not a default for new projects.

## Tooling
- `ui-design-system/scripts/design-lint.sh <dir>` — flags the banned patterns above.
- Skills added: `impeccable` (audit/polish), Emil Kowalski `emil-design-eng` + `animate`. Installed by copying skill folders only (no hooks, no settings changes). House rules in `ui-design-system` win on conflict.

## Rollout
1. Update `ui-design-system` + install skills.
2. Audit all in-scope projects; fix icons per project on `chore/icon-cleanup` worktrees.
3. `landing-ez`: separate plan → user approval → fix.
