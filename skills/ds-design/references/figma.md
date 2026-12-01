# Figma — how to work in it

Used by `ds-design` (read and write) and `ds-review` (read only), through the official
Figma MCP server.

## Every session, first

1. `whoami` — confirms sign-in.
2. Work out the file key from the link:
   - `figma.com/design/{fileKey}/{name}?node-id={a-b}` → node id is `a:b` (swap `-` for `:`)
   - `figma.com/design/{fileKey}/branch/{branchKey}/{name}` → use `branchKey` as the file key
3. `create_session` with the file key and a one-line task — **before any other file call**,
   read-only ones too. Reuse the session id it returns for the rest of the task.
4. New file needed → `create_new_file` first, then `create_session` on the key it returns.
   Ask before creating a file.

## Figma's own skills — load before these calls

The Figma server ships skills with the exact steps. Load the one that fits before its call;
where it disagrees with this file, it wins. No Figma plugin installed → read the fallback
from the server (`skill://figma/{name}/SKILL.md`).

| Before | Load |
|---|---|
| `use_figma` (any write to a file) | `figma-use` |
| Drawing a page or screen | `figma-generate-design` |
| `get_design_context` | `figma-design-to-code` |
| `generate_diagram` (a flow in FigJam) | `figma-generate-diagram` |

## Reading (both skills)

| Need | Call |
|---|---|
| Pages, frames and structure | `get_metadata` |
| The design-system libraries linked to the file | `get_libraries` |
| Find a component, style or variable | `search_design_system` |
| The variables (tokens) a frame uses, with values | `get_variable_defs` |
| How a frame looks | `get_screenshot` |
| A frame's structure and values for engineering | `get_design_context` |
| Review comments | `get_comments` |

**Exact values come from `get_variable_defs` and `get_design_context`, never from a
screenshot.** A value with no variable behind it is a one-off — `ds-review` reports it.

## Writing (ds-design only)

1. **Find before you draw.** `get_libraries`, then `search_design_system` for every
   component the UX brief names (Button, Table, Sidebar, Badge …). Use the library's
   component instances and variables — never redraw a component that exists.
2. **Page and frames.** A page named `{epic} / {feature}`; one frame per screen and state,
   named `{feature} / {screen} / {state}`. Desktop width 1440. Auto layout on every frame.
3. **Draw with `use_figma`** (after loading `figma-use`), one screen at a time. Bind colours,
   type, radius and spacing to the library's variables and styles — no raw hex, no detached
   instances.
4. **A missing token or component** → stop and ask. Add one to the library only when the
   user asks; a new local component is named and listed in the design note.
5. **Look after each screen.** `get_screenshot`, fix, then go on.

## Never

- Write to the design-system library file itself, unless the user asks for a library change.
- Delete or replace frames the run did not create, without asking.
- Show raw file keys or node ids to the user — use the link and frame names.
- Use the other Figma tools on the server (image, video, shader and workflow generation) —
  they are not part of designing a product screen.

## The link for the design note

The file link with `?node-id=` pointing at the feature's page, plus the frame names.
