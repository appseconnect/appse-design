# appse-design

Product Design skills for appse ai. Requires `appse-core`.

| Skill | Use it to | Writes |
|---|---|---|
| `/ds-design {epic}/{feature}` | Design one feature — the flow first, then the screens — in the team's design tool | Screens in Paper or Figma · `handbook/design/handoffs/{epic}/{feature}.md` |
| `/ds-review {epic}/{feature}` | Check a design before anyone builds from it. Read-only | `handbook/design/handoffs/{epic}/{feature}-review-{YYYY-MM-DD}.md` |

## Which tool

One design tool per team: **Paper** (paper.design) or **Figma**. Both skills read the choice
from `arise-specs/.appse/skills-config.yaml` → `design`, and check that tool's MCP server is
connected before doing anything. No setting yet → the skill asks once and offers to save it.
Template: `skills/ds-design/references/skills-config.design.template.yaml`.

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
  F["/pm-feature<br/>Feature doc"] --> D["/ds-design<br/>flow + screens"] --> R["/ds-review<br/>ready to build?"] --> E["/pm-epic<br/>UX link in the EPIC"]
```

The feasibility "design check" on a Feature doc stays with `/pm-feature {epic}/{feature} design check`.
