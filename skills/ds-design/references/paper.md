# Paper (paper.design) — how to work in it

Used by `ds-design` (read and write) and `ds-review` (read only), through the Paper MCP
server. Paper runs as a desktop app; the server talks to the file the user has open.

## Every session, first

1. `get_guide({ topic: "paper-mcp-instructions" })` — Paper's own rules. Load it once per
   session, before any other Paper call. Where it disagrees with this file, it wins.
2. `get_basic_info` — the open file, its artboards, sizes and fonts.
3. `get_selection` — what the user is looking at.

Work on the file the user has open unless the config names another; find others with
`list_resources`. You cannot switch the page the user is viewing — pass the page instead.

## Reading (both skills)

| Need | Call |
|---|---|
| What is in the file | `get_basic_info`, `get_tree_summary`, `get_children`, `find_nodes` |
| The design-system tokens | `get_tokens` |
| One element's exact values | `get_node_info`, `get_computed_styles` |
| How a screen looks | `get_screenshot` |
| Structure for engineering | `get_jsx` |
| Review comments | `list_comment_threads`, `get_comment_thread` |

**Exact values come from `get_computed_styles` and `get_tokens`, never from a screenshot.**
A screenshot shows whether it looks right; it cannot tell you a colour or a size.

## Writing (ds-design only)

1. **Tokens first.** `get_tokens` on the working file. Tokens from
   `handbook/design-system/index.md` missing → ask, then add them with `create_tokens`
   (names as in the handbook: `brand-500`, `background`, `border`, `radius-md` …). Change an
   existing token (`set_tokens`) only when asked — it changes every screen that uses it.
2. **Fonts.** `get_font_family_info` before the first text styling in a session. Use the
   families the design system names. Font size and line height in px, letter spacing in em.
3. **Page and artboards.** `create_page` named `{epic} / {feature}`; `create_artboard` per
   screen and state, named `{feature} / {screen} / {state}`. Desktop width 1440.
4. **Draw with `write_html`**, one visual group per call — the shell, then the header, then
   the table, and so on. Not a whole screen in one call.
5. **Repeat by copying.** For another state or a repeated row, `duplicate_nodes`, then
   `update_styles` and `set_text_content`. Faster and more consistent than rewriting.
6. **Lists and nav rows** — fixed-width slots for icons and trailing actions
   (`flexShrink: 0`). A gap alone does not line columns up across rows.
7. **Look after each screen.** `get_screenshot`. Content clipped → set the artboard height
   to `fit-content` with `update_styles`; do not guess a taller fixed height.
8. **Finish.** `finish_working_on_nodes` when the drawing or editing is done — every run.

## Never

- Delete (`delete_nodes`), archive or move anything the run did not create, without asking.
- Show raw node ids to the user — use artboard and layer names.
- Export or share files outside the team's workspace unless asked.

## The link for the design note

Paper file name → page name → artboard names. Add a share link if the user gives one.
