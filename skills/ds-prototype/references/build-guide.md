# Build guide

How to turn designed screens into prototype screens. The project's own rules (`AGENTS.md`,
`README.md`) come first; this guide fills what they leave open.

## Reading the design

- Read values from the tool, never from a screenshot. Paper: `get_jsx` and
  `get_computed_styles`. Figma: `get_design_context` and `get_variable_defs`. A screenshot is
  only for comparing at the end.
- What the tool gives back is a guide, not code to paste. Rebuild it with the project's own
  components and classes.
- Match each colour, size and space to a token or class the project already has. No match →
  stop and ask. Do not make up a value, and do not add a one-off colour.
- Copy screen text exactly as designed.
- Build for desktop at 1440px wide first. Build a smaller size only if it is drawn.
- Status is never colour alone — keep the icon or the word with it.

## Reuse first

Before making a component, look for one in the project: its shared components, then the
parts of screens already built. Start each page from the project's page shell (menu, header,
body), not from an empty page. A new component is the exception — name it in the build plan
and in the prototype note.

## Mock data

- **Made up.** No real customers, people or companies. Emails and links use `example.com`.
  Nothing that looks like a password, key or token.
- **Shaped like the API.** Same field names and nesting as the real response, when one
  exists. No API yet → pick a shape, and list it under **Open questions** for Engineering.
- **Enough to look real.** A list needs enough rows to show paging, long names, and each
  status in the design.
- **Types live in their own files**, never inside a mock file.

## States

Every screen works in four states. Each one is a designed screen, or it is listed in the
note under **Differences from the design**.

| State | What the user sees |
|---|---|
| Full | The screen with data |
| Empty | The empty message and its next step, as designed |
| Loading | A skeleton or loader, in the shape of the content |
| Error | What went wrong and how to try again |

Other states in the Feature doc (no permission, partly loaded, limit reached) → build them
the way the project fakes them, or list them under **Not built**.

## Loads and saves

- A load goes through the project's mock loader, so the state switch works on it.
- A save waits a moment, then changes a copy held in memory. A reload brings the first data
  back.
- A button with no faked result says so ("Prototype: not saved") — it never fails silently
  and never looks like it worked.
- Nothing is sent anywhere. No `fetch` to a real address.

## Build order

1. Types
2. Mock data
3. Load and save functions
4. Components
5. The page, with its four states
6. The menu entry and the feature list entry

Run the project after each screen and look at it before starting the next.
