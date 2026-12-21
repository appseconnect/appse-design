---
name: ds-prototype-init
description: >
  Gets the team's prototype project ready — the Next.js project where designs are built as
  clickable screens with mock data. Uses the project the team already has, or creates a new
  one when there is none, checks it runs, and saves its name in arise-specs so every designer
  builds in the same place. Trigger on "set up the prototype", "prototype init", "create a
  prototype project", "new prototype project", "which prototype project do we use", "use this
  repo for prototypes", or "ds-prototype-init". To build a design into the prototype, use
  ds-prototype.
---

# ds-prototype-init — Prototype project setup

Sets up **one prototype project** for the team. Run it once; run it again any time to check
the setup.

Read before starting: `conventions/paths.md` and `conventions/plain-english.md` (appse-core).

**Core principle:** one prototype project per team, named in one place. Use what exists
before creating anything new.

---

## Usage

```
/ds-prototype-init                      ← check, or ask what to use
/ds-prototype-init {path or git URL}    ← use an existing project
/ds-prototype-init new {name}           ← create a new project
```

---

## Step 0 — What is set today

Pull the latest `arise-specs`, so you read the team's current setting. Read
`arise-specs/.appse/skills-config.yaml` → `prototype.repo`. It is the name of a folder beside
`arise-specs`.

| Found | Do |
|---|---|
| Set, and the folder is there | Say which project it is. Go to Step 2 |
| Set, but the folder is missing | Ask for its path or git URL, then use it |
| Not set, a path or URL was given | Use it. Clone it beside `arise-specs` if it is a URL |
| Not set, nothing given | Ask: "Do you already have a prototype project, or shall I create a new one?" |

Using an existing project changes nothing inside it. Any Next.js project works — this skill
does not need a set folder layout. `/ds-prototype` learns the layout from the project itself.

A project that is not beside `arise-specs` → ask to move or clone it there. Do not save a
full path in the setting; it would be wrong on the next person's machine.

## Step 1 — Create a new project (only when asked)

Needs Node 22 or newer, pnpm and git. Missing → say how to install it, and stop.

> "I'll create **{name}** beside `arise-specs`: a Next.js project with a small starter for
> mock data. Nothing is created yet. Say 'create it'."

On yes:

1. Create the project, without questions:
   `pnpm create next-app@latest {name} --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --yes`
2. Copy the files in `references/starter/` into the project, at the same paths, as they are.
   `src/app/page.tsx` replaces the one that came with the project. If the project already
   has an `AGENTS.md`, keep what is in it — put the starter's rules above it.
3. In `src/app/layout.tsx`, import `MockStateSwitcher` from `@/components/mock-state-switcher`
   and put `<MockStateSwitcher />` after `{children}`. Set the page title to
   `{name} · appse ai prototype`.
4. If the first step did not make a git repository: `git init`. Then one commit on `main`.

Never create a remote. Never push.

## Step 2 — Check it runs

Install, start the project the way its `README.md` or `package.json` says, and open the home
page.

| Result | Do |
|---|---|
| Opens | Go on |
| Fails | Show the error as it is. Do not save the setting |

Stop the project when the check is done.

## Step 3 — Save the setting

> "Shall I save **{repo}** as the team's prototype project in
> `arise-specs/.appse/skills-config.yaml`? Nothing is saved yet."

On yes: add the block from `references/skills-config.prototype.template.yaml`, show the diff,
save. Never touch any other block in the file.

On no: "Setup is not finished — `/ds-prototype` needs this setting to run."

Then add the project to the workspace file. Find `arise-workspace.code-workspace` beside
`arise-specs` and follow **Writing the workspace file** in `conventions/workspace.md`
(appse-core): add the project's folder if it is not there, ask before writing, and never
remove or change a folder that is already there. No workspace file → skip this, and say
`/design-setup` creates it.

> "The prototype project is **{repo}**, and it runs.
>
> **What's next.**
> - Build a designed feature → `/ds-prototype {epic}/{feature}`
> - {new project only} Share it with the team — ask Engineering for a repo to push it to
> - Commit the setting in `arise-specs` so the rest of the team gets it"

---

## Output Rules

- One prototype project per team. The setting decides, not what is on this machine.
- Only the project's folder name goes in the config. No paths, links, passwords, keys or tokens.
- The only change to the workspace file is adding this project's folder.
- Never change files in an existing project. Never create a remote, never push.
- Always write **appse ai** — lowercase, with a space. Made-up data only.
- User-facing text follows `conventions/plain-english.md`.
