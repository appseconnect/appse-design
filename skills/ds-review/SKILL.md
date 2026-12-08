---
name: ds-review
description: >
  Checks a design before anyone builds from it. Reads the screens for one feature from the
  team's design tool — Paper (paper.design) or Figma, whichever arise-specs says the team
  uses — and checks them against the Feature doc (every story and acceptance criterion has a
  screen), the design system in arise-specs (tokens and components, no one-off values), the
  app layout, screen states (empty, loading, error, no permission), accessibility, AI
  patterns and UI copy. Reads exact values from the tool, never from a screenshot. Writes a
  dated design review: must fix, should fix, nice to fix. Read-only — it never changes the
  design. Trigger on "check the design", "review the design", "design review", "design QA",
  "is this design ready", "does this match the design system", "check this Figma", "check
  this Paper file", "audit the screens", or "ds-review". To draw or change screens, use
  ds-design. To build the design as a clickable prototype, use ds-prototype. The feasibility
  "design check" on a Feature doc is /pm-feature.
---

# ds-review — Check a design

Checks the screens for one **feature** and says whether they are ready to build from.
It reads the design; it never changes it. Fixing is `ds-design`.

Read before starting: `conventions/gates.md` (the one rule) and `conventions/plain-english.md` (appse-core).

**Core principle:** every finding names the screen, what is wrong, and what to do. Exact
values come from the tool. A finding without evidence is not a finding.

---

## Usage

```
/ds-review {epic}/{feature}
/ds-review {link to a Figma frame, or the name of a Paper artboard}
/ds-review {epic}/{feature} system     ← design-system check only
```

---

## Step 0 — Which tool, which design system

Follow `../ds-design/references/tool-check.md` from its first step, then load the tool's
rules — `../ds-design/references/paper.md` or `../ds-design/references/figma.md`.
Use the **Reading** calls only.

## Step 1 — Find what to check

1. Load the Feature doc — `handbook/product/epics/{epic}/features/{feature}.md` — every
   story, acceptance criterion and scenario.
2. Load the design note — `handbook/design/handoffs/{epic}/{feature}.md` — for the link,
   the screen list and the states the designer said are not needed.
3. Open the screens in the tool from that link.

| Found | Do |
|---|---|
| No design note, but the user gave a link or a name | Check that. Say once: "There is no design note for this yet — `/ds-design` writes one." |
| No design note and no link | Ask: "Which screens should I check? {Paper: 'Give me the page or artboard name.' · Figma: 'Paste the link.'}" |
| A link only, no feature named | Run the checks that need no Feature doc (2–8). Say check 1 was skipped, and why |
| The link is for the other tool (a Figma link, but the team uses Paper) | Say what the setting is. Check it only on a clear yes, and note it in the review |

List the screens you found and confirm before checking:

> "I found {n} screens for **{title}** in {tool}: {names}. I'll check these against the
> Feature doc and the design system. Nothing in the design will be changed."

## Step 2 — Run the checks

Take a screenshot of every screen, and read its exact values with the tool's reading calls.
Then go through `references/checklist.md` — all eight checks, in order:

1. **Covers the feature** — every acceptance criterion has a screen
2. **States** — empty, loading, error, partial data, no permission
3. **Design system** — tokens and existing components; no one-off values
4. **Layout** — the app shell from `handbook/design-system/layout.md`
5. **Accessibility** — contrast, focus, keyboard, not colour alone
6. **AI patterns** — only when the feature has an AI step
7. **Copy and brand** — plain words, **appse ai**, partner marks, synthetic data
8. **Open comments** — unresolved review comments in the file

`system` run → checks 3 and 4 only.

The checklist says how serious each kind of finding is. Do not make it up per finding.

## Step 3 — Decide

The one rule from `conventions/gates.md`. It follows from the findings — never a judgement call:

| Found | Outcome |
|---|---|
| Anything that **must** be fixed | **Not ready** — these must be fixed first |
| Anything that **should** be fixed | **Ready, with a few things to fix first** |
| Only small things, or nothing | **Ready to build** |

A check that could not be run (no Feature doc, a value the tool would not return) is listed
as **Not checked — {reason}**. Never count it as passed.

## Step 4 — Show the review

Load `references/design-review-template.md` and follow it exactly (`conventions/templates.md`).

> "Here is the design review for **{title}**. Nothing is saved yet.
> **{Outcome in words}.** {n} things must be fixed, {n} should be fixed, {n} are nice to fix.
> The first one to look at: {the most serious finding, one line}.
> Tell me what to change, or say 'save it'."

## Step 5 — Save

Run **fumadocs-formatting** before saving.

Save `handbook/design/handoffs/{epic}/{feature}-review-{YYYY-MM-DD}.md`. A second review on
the same day adds `-2`. Never overwrite an earlier review — the history is the point.

Do not edit the design, the design note, the EPIC or the Feature doc.

> "Saved at `{path}`.
>
> **What's next.**
> - {Not ready / a few things to fix} → fix them with `/ds-design {epic}/{feature} update`, then run this again
> - {Ready to build} → ask your PM to put the link in the EPIC's **UX** section (`/pm-epic {epic}`), and tell Engineering the screens are ready
> - {Ready to build} → build it as a clickable prototype with mock data → `/ds-prototype {epic}/{feature}`
> - {n} questions are for the PM: {list or 'none'}"

---

## Before you finish — offer cleanup

After the save and the report, run **offer-worktree-cleanup** (`conventions/branches.md`,
appse-core). This is the last skill the Product Designer runs on a feature, so it is the moment to ask —
unless a prototype is being built next (`/ds-prototype`), which asks instead.

- The work is merged and nothing is left unsaved → offer to remove the workspace
  (`/worktree-cleanup`). Remove it only on a yes.
- Not merged yet, or changes are not saved to the server → do not offer. Say in one
  line what is still to do, and that `/worktree-cleanup` comes after it.
- Not in a worktree → skip this without a word.

---

## Output Rules

- Plain English for everything the user reads — `conventions/plain-english.md`
- Follow the review template exactly — `conventions/templates.md`
- Read-only: never write to the design file, even to fix something small
- The tool and the design system come from arise-specs — `tool-check.md`
- Exact values from the tool; a screenshot is for looking, not measuring
- Every finding: screen · what is wrong · what to do. Roles and dates only — never names or emails
- The outcome follows the one rule; a must-fix always means **Not ready**
- A check that was not run is **Not checked**, never a pass
- A screen that does not match a story is a question for the PM, not a design finding to "fix" by changing the story
- Never show raw node ids or file keys — use screen names and links
