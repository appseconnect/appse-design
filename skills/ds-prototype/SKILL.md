---
name: ds-prototype
description: >
  Builds a designed feature as a clickable Next.js prototype with mock data. Reads the
  Feature doc and the design note, reads the screens from the team's design tool — Paper or
  Figma — and builds them in the team's prototype project following that project's own rules:
  screens, components, mock data and the full, empty, loading and error states. No real API
  calls. Saves a short prototype note with how to run it. Works on one feature, a whole EPIC
  or one user story. Trigger on "prototype this feature", "build the prototype", "design to
  prototype", "implement the design in the prototype", "make this design clickable",
  "prototype this epic", "prototype this story", or "ds-prototype". To set up the prototype
  project, use ds-prototype-init. To draw the screens first, use ds-design.
---

# ds-prototype — Design to prototype

Builds one **feature** in the prototype project, from its design. One feature at a time.

Read before starting: `conventions/paths.md` and `conventions/plain-english.md` (appse-core).

**Core principle:** the design says how it looks, the Feature doc says what it does, the
project's own rules say how to build. Mock data only — never a real API. Reuse before you
build new.

---

## Usage

```
/ds-prototype {epic}/{feature}             ← one feature
/ds-prototype {epic}                       ← each designed feature, one at a time
/ds-prototype {epic}/{feature} story {n}   ← one user story
/ds-prototype {epic}/{feature} update      ← change what is already built
```

---

## Step 0 — Project and design tool

1. Pull the latest `arise-specs`. Read `arise-specs/.appse/skills-config.yaml` →
   `prototype.repo` — the project's folder, beside `arise-specs`. Not set, or the folder is
   missing → stop: "Set up the prototype project first → `/ds-prototype-init`." Never guess a
   project, and never build in another one because it happens to be on this machine.
2. Learn the project from the project itself. Read its `AGENTS.md`, `README.md` and
   `package.json`. They say where screens, components, types and mock data go, how loads and
   saves are faked, and how to run and check it. No rules file → read one feature that is
   already built and follow it. Where the project's rules and this skill differ, the project
   wins.
3. Check the design tool: follow `../ds-design/references/tool-check.md` from its first
   step, then load `../ds-design/references/paper.md` or `figma.md`.

> "I'll build in **{repo}**. The design is in **{Paper · Figma}**, and it is connected."

## Step 1 — Find the feature

Load `handbook/product/epics/{epic}/features/{feature}.md` and the design note
`handbook/design/handoffs/{epic}/{feature}.md`.

| Found | Do |
|---|---|
| No Feature doc | Stop: "This needs a Feature doc first → `/pm-feature`." |
| No design note | Stop: "This needs a design first → `/ds-design {epic}/{feature}`." |
| No design review, or the latest one has open **must fix** items | Warn: "The design is not checked yet — screens may change." Go on only on a yes |
| A prototype note already exists (`{feature}-prototype.md`) | Treat the run as `update` — load the note, change only what is asked |

Whole EPIC: list its features, say which have a design note, and do those one at a time —
Steps 1 to 6 for each, with its own build plan. One story: build only the screens that story
needs, and say which stories are left.

Read every story, every acceptance criterion and every scenario. They say what each screen
must do.

## Step 2 — Read the design

Take the screens and their states from the design note. Then read each screen from the tool
through its MCP server — exact sizes, colours, spacing and text. Never read values from a
screenshot. Follow `references/build-guide.md`.

## Step 3 — Build plan

Show one row for each screen:

| Screen | Route | Components | Mock data | States | Covers |
|---|---|---|---|---|---|
| {name in the design} | {address in the prototype} | {existing · new} | {what data, how many rows} | {full · empty · loading · error} | {feature}#AC-{NN} |

Under it, list the gaps: a story with no screen, a screen with no story, a value in the
design with no token in the project.

> "This is what I'll build. Nothing is changed yet. Tell me what to change, or say 'build it'."

## Step 4 — Build

Work on a feature branch — follow the project's branch rule, or use
`appseai/{user}/{epic}/{feature}`. Never build on `main`. Uncommitted changes already there →
stop and show them.

Build in this order, each part where the project's rules say it goes:

1. Types
2. Mock data — made up, shaped like the real API response
3. Load and save functions — loads go through the project's mock loader; saves are faked, never sent
4. Components — existing ones first; a new one is the exception
5. The page, with all four states: full, empty, loading, error
6. The menu entry, and the entry in the project's list of features, if it has one

Build one screen, look at it running, then build the next. Mark each new or changed file the
way the project asks.

## Step 5 — Check your own work

1. Run the project's own lint, type and test commands.
2. Start the project. Open each screen in each state.
3. Compare each screen with the design, side by side.
4. Walk through every acceptance criterion in the build plan.

Show what failed as it is. Fix it, or list it in the note under **Not built**. Never say a
check passed when it did not run.

## Step 6 — Save the prototype note

Load `references/prototype-note-template.md` and follow it exactly (`conventions/templates.md`).
Run **fumadocs-formatting** before saving.

1. Save `handbook/design/handoffs/{epic}/{feature}-prototype.md`. Show it first — "Nothing
   is saved yet."
2. Do not commit or push, in either repo, without a yes.
3. Do **not** edit the EPIC, the Feature doc or the design note.

> "Built **{feature}** in {repo}. Run it with `{command}` and open `{route}`.
>
> **What's next.**
> - Ask your PM to put the link in the EPIC's **UX** section → `/pm-epic {epic}`
> - Differences from the design are in the note: {list or 'none'}
> - {only if the project has one} Move it to the product → {the project's own sync step}"

---

## Output Rules

- Mock data only. No real API calls, no real customer data, no passwords, keys or tokens.
- The project's own rules win over this skill.
- Never change what the feature does — that belongs to the PM. Never edit the EPIC or the Feature doc.
- A difference from the design is listed in the note, never hidden.
- Always write **appse ai** — lowercase, with a space. Never alter partner marks (SAP, Microsoft, Google, AWS).
- No roadmap promises in screen text. No raw node ids or file keys in anything the user reads.
- User-facing text follows `conventions/plain-english.md`.
