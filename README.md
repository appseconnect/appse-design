# appse-design

Product Design skills for appse ai. Requires `appse-core`.

| Skill | Use it to | Writes |
|---|---|---|
| `/ds-design {epic}/{feature}` | Design one feature — the flow first, then the screens — in the team's design tool | Screens in Paper or Figma · `handbook/design/handoffs/{epic}/{feature}.md` |
| `/ds-review {epic}/{feature}` | Check a design before anyone builds from it. Read-only | `handbook/design/handoffs/{epic}/{feature}-review-{YYYY-MM-DD}.md` |
| `/ds-prototype-init` | Set up the team's prototype project once — use the one you have, or create a new one | `prototype` in `arise-specs/.appse/skills-config.yaml` · a new Next.js project, only when asked |
| `/ds-prototype {epic}/{feature}` | Build a designed feature as a clickable prototype with mock data — one feature, a whole EPIC or one story. Optional: a Figma link, or a Paper page or artboard name, to say which screens | Screens in the prototype project · `handbook/design/handoffs/{epic}/{feature}-prototype.md` |

## Which tool

One design tool per team: **Paper** (paper.design) or **Figma**. Both skills read the choice
from `arise-specs/.appse/skills-config.yaml` → `design`, and check that tool's MCP server is
connected before doing anything. No setting yet → the skill asks once and offers to save it.
Template: `skills/ds-design/references/skills-config.design.template.yaml`.

## Which prototype project

One prototype project per team — any Next.js project. `arise-specs/.appse/skills-config.yaml` →
`prototype.repo` names its folder, beside `arise-specs`. That is the only setting: no paths,
ports or commands. `/ds-prototype` learns where things go from the project's own `AGENTS.md`,
`README.md` and `package.json`. No setting yet → `/ds-prototype-init` asks and saves it.
Template: `skills/ds-prototype-init/references/skills-config.prototype.template.yaml`.

## Which design system

From arise-specs, in this order:

1. brand-guideline skill — name, logo, partner marks
2. `handbook/design-system/index.md` — tokens and components (`@arise/ui`)
3. `handbook/design-system/layout.md` — the app shell
4. the design-system file in the tool, named in `design.system.file`
5. `DESIGN.md` (this repo) — only what the handbook does not cover: status, AI patterns, accessibility

## Where it fits

```mermaid
flowchart LR
  F["/pm-feature<br/>Feature doc"] --> D["/ds-design<br/>flow + screens"] --> R["/ds-review<br/>ready to build?"] --> P["/ds-prototype<br/>clickable, mock data"] --> E["/pm-epic<br/>UX link in the EPIC"]
```

The feasibility "design check" on a Feature doc stays with `/pm-feature {epic}/{feature} design check`.
