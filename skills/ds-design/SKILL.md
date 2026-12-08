---
name: ds-design
description: >
  Helps Product Designers design the UX and UI of one feature in the team's design tool —
  Paper (paper.design) or Figma, whichever arise-specs says the team uses. Checks which tool
  is set and connected, reads the design system from arise-specs, works out the flow, screens
  and states from the Feature doc (UX first), then draws the screens in the tool through its
  MCP server using design-system tokens and components only. Saves a short design note with
  the link, ready for the PM to put in the EPIC. Trigger on "design this feature", "design the
  UI for …", "design the UX for …", "create screens for …", "mock up …", "wireframe …",
  "draw this in Paper", "draw this in Figma", "ds-design", or "which design tool do we use".
  To check a finished design, use ds-review. To build it as a clickable prototype, use
  ds-prototype.
---

# ds-design — Design a feature (UX, then UI)

Designs one **feature** in the team's design tool: the flow first, then the screens.
One feature per run. The Feature doc says **what** it must do; this skill decides how it
looks and flows, never what it does.

Read before starting: `conventions/paths.md` and `conventions/plain-english.md` (appse-core).

**Core principle:** infer from the Feature doc and the design system; ask only the gaps
(3 questions at most). Reuse before you invent — a new component is the exception.

---

## Usage

```
/ds-design {epic}/{feature}
/ds-design {epic}/{feature} ux        ← flow and screen list only, nothing drawn
/ds-design {epic}/{feature} update    ← change screens already drawn
```

---

## Step 0 — Which tool, which design system

Follow `references/tool-check.md` from its first step. It works out:

- **the tool** — Paper or Figma, from `arise-specs/.appse/skills-config.yaml` → `design.tool`
- **that its MCP server is connected** — not connected → stop, say how to connect
- **the design system** — the handbook docs and the design-system file in the tool

Then load the tool's own rules: `references/paper.md` or `references/figma.md`. Never guess
the tool, and never draw in the other one because it happens to be connected.

Say what you found before going on:

> "The team designs in **{Paper · Figma}**, and it is connected. I'll use the design system
> from `handbook/design-system/` and the **{design-system file}** in {tool}."

## Step 1 — Find the feature

Load `handbook/product/epics/{epic}/features/{feature}.md`, and from its EPIC
(`epics/{epic}/epic.md`): **Target personas**, **User journey** and **UX**.

| Found | Do |
|---|---|
| No Feature doc | Stop: "This needs a Feature doc first → `/pm-feature`." |
| Status **Draft** | Warn: "The PM is still writing this. I can sketch the flow, but screens may change." Go on only on a yes |
| Design row of the Feasibility check says **No** | Stop and show the reason in that row |
| A design note already exists (`handbook/design/handoffs/{epic}/{feature}.md`) | Treat the run as `update` — load the note, change only what is asked |

Read every story, every acceptance criterion and every scenario. They are the brief.

## Step 1b — Start in the feature's workspace

Run **ensure-worktree** (`conventions/branches.md`, appse-core) for `{epic}/{feature}`
before anything is saved. Already in that feature's worktree → carry on without a word.
Not in one → ask once whether to set it up; on a yes, `/worktree-start` runs and the
files from this skill are saved inside the new worktree. On a no, carry on where you
are and say where the files will be saved.

## Step 2 — Read the design system

Read what Step 0 found, in this order. A later source never overrides an earlier one.

1. **brand-guideline skill** — the name (always **appse ai**, lowercase with a space), logo and
   partner marks. Partner marks (SAP, Microsoft, Google, AWS) are never altered.
2. **`handbook/design-system/index.md`** — tokens and the component list. This is what the
   product is built with (`@arise/ui`).
3. **`handbook/design-system/layout.md`** — the app shell: sidebar, `Header`, `Body`,
   full-screen editor.
4. **The design-system file in the tool** — its tokens, styles and components.
5. **`DESIGN.md`** (this plugin) — only for what the handbook does not cover: status badges,
   AI and agent patterns, accessibility, do's and don'ts. Where it gives a different value
   from the handbook, the handbook wins. List the difference in the design note under
   **Open questions** — never pick silently.

If the tool's design-system file and the handbook disagree (a colour, a radius, a font), use
the handbook value and list it the same way.

## Step 3 — UX first: flow, screens, states

Nothing is drawn yet. Work out, from the stories and scenarios:

- **The flow** — where the user starts, each step, where it ends. Mermaid `flowchart`.
- **The screens** — one row each: screen, what the user does there, which stories and
  acceptance criteria it covers (`{feature}#AC-{NN}`).
- **The states** each screen needs: normal, empty, loading, error, partial data, no permission.
  A state that cannot happen is `Not needed — {reason}`, never left out.
- **Components** — which existing `@arise/ui` components each screen uses, and any that
  do not exist yet.
- **AI moments** — if the feature has an AI step: what the AI is doing, how the user tells
  AI output from their own, approve / reject, explain, undo (`DESIGN.md` → AI & Agent Patterns).

Ask only what the docs do not answer, one question at a time, with an example answer. For example:

1. "Where does the user start this from — the workflow list, inside a workflow, or settings?"
2. "Is this a full page, a side panel or a dialog? Similar screens today use a side panel."
3. "Does this need to work on a 1024px laptop, or desktop only?"

Every acceptance criterion must land on a screen. One that cannot → say so; it is a question
for the PM, not something to design around.

Show the UX brief and wait:

> "Here is the flow and the {n} screens I plan to draw for **{title}**. Nothing has been drawn
> yet. {n} acceptance criteria are covered; {list any that are not}. I'd add {n} new
> components: {list or 'none'}. Tell me what to change, or say 'draw it'."

`ux` run → stop here. Offer to save the brief as the design note (Step 6) without a link.

## Step 4 — UI: draw the screens

Confirm where before the first write — the file, the page, and that you are adding, not
replacing:

> "I'll add {n} artboards to **{file}**, on a page called **{epic} / {feature}**. Nothing
> already there is changed. Go ahead?"

Then follow the tool file (`references/paper.md` or `references/figma.md`). In both tools:

- **One artboard per screen and state**, named `{feature} / {screen} / {state}` —
  e.g. `failed-run-alerts / Alert settings / Empty`.
- **Tokens only.** Every colour, font size, radius and space is a design-system token.
  No one-off values. Something has no token → stop and ask; do not make one up.
- **Existing components first.** Use the design-system file's components. A new component is
  drawn once, named, and listed in the design note for the design-system owner.
- **Real layout shell.** Start each page from the shell in `layout.md` — sidebar, `Header`,
  `Body` — not a blank rectangle.
- **Desktop at 1440px wide**; add 1024px only for screens the brief said need it.
- **Synthetic data only.** No real customer names, emails or record ids. No roadmap promises
  in copy. UI copy follows `conventions/plain-english.md`.
- **Status is never colour alone** — an icon and a label too.
- **Build in small pieces** and look at a screenshot after each screen. Fix what is off
  before starting the next one.

`update` run → change only the screens asked for. Never delete a screen or an artboard without
asking first; say which ones would go.

## Step 5 — Check your own work

Before showing it, take a screenshot of every artboard and check:

- nothing clipped, overlapping or off the grid
- every screen in the brief is drawn, with every state
- text contrast is at least 4.5:1; focus is visible on interactive elements
- **appse ai** is written lowercase with a space everywhere

Fix what fails. This is a quick self-check; the full check is `/ds-review`.

> "The {n} screens for **{title}** are drawn in {tool}. Have a look — tell me what to change,
> or say 'looks good'."

## Step 6 — Save the design note

Load `references/design-note-template.md` and follow it exactly (`conventions/templates.md`).
Run **fumadocs-formatting** before saving.

1. Save `handbook/design/handoffs/{epic}/{feature}.md`. Show it first — "Nothing is saved yet."
2. Do **not** edit the EPIC or the Feature doc. They belong to the PM.

> "Saved the design note at `{path}`. The screens are in {tool}: {link or file and page name}.
>
> **What's next.**
> - Check it before anyone builds from it → `/ds-review {epic}/{feature}`
> - Build it as a clickable prototype with mock data → `/ds-prototype {epic}/{feature}`
> - Ask your PM to put the link in the EPIC's **UX** section → `/pm-epic {epic}`
> - {n} open questions are in the note for the PM: {list or 'none'}"

---

## Output Rules

- Plain English for everything the user reads — `conventions/plain-english.md`
- Follow the design-note template exactly — `conventions/templates.md`
- The tool comes from `skills-config.yaml`, never from a guess; one tool per team
- The design system comes from arise-specs; `DESIGN.md` only fills what it does not cover
- UX brief is agreed before anything is drawn
- Confirm before the first write to a design file; never delete or replace without asking
- Tokens and existing components only; a new one is named and listed, never hidden
- Never change stories, acceptance criteria, the EPIC or the Feature doc
- Always **appse ai**; partner marks unaltered; synthetic data only; no roadmap promises
- Never show raw node ids or file keys to the user — use names and links
