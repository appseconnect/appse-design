# Tool check — which design tool, which design system

Shared by `ds-design` and `ds-review`. Run it at the start of every run. It changes nothing
in a design file.

## 1. Read the setting

Read `arise-specs/.appse/skills-config.yaml` → `design`:

```yaml
design:
  tool: "paper"        # paper | figma
  system:
    doc: "handbook/design-system/index.md"
    layout: "handbook/design-system/layout.md"
    file: ""           # the design-system file in the tool
  product_file: ""     # where feature screens are drawn
  notes_path: "handbook/design/handoffs"
```

Pull the latest `arise-specs` first, so you read the team's current setting.

| Found | Do |
|---|---|
| `design.tool` is `paper` or `figma` | Use it. Go to step 2 |
| No `design` block, or `tool` is empty | Go to step 3 |
| Any other value | Stop: "`design.tool` in `skills-config.yaml` says `{value}`. It must be `paper` or `figma`." |

## 2. Check the tool is connected

Make one read-only call to the tool's MCP server:

| Tool | Server | Check call | Connected when |
|---|---|---|---|
| Paper | Paper (`paper` / `paper-desktop`) | `get_basic_info` | it returns the open file |
| Figma | Figma | `whoami` | it returns the signed-in user |

| Result | Do |
|---|---|
| Connected | Go to step 4 |
| Paper server missing or no file open | Stop: "The team designs in Paper, but I can't reach it. Open the Paper desktop app with a file open, then run this again. Not installed → `/design-setup`." |
| Figma server missing or not signed in | Stop: "The team designs in Figma, but I'm not signed in. Connect Figma in your AI tool's connector settings, then run this again. `/design-setup` re-checks it." |
| The set tool is not connected but the other one is | Stop, same message. Never switch tools on your own — designs would end up in two places |

## 3. No setting yet — ask once, then record it

Check which servers are connected (the two calls in step 2), then ask:

> "arise-specs does not say which design tool the team uses yet. Which one should I use?
>
> - **Paper** (paper.design) — {connected · not connected}
> - **Figma** — {connected · not connected}
>
> This is a team setting: everyone's designs go in the same tool."

Then offer to record it, so nobody is asked again:

> "Shall I save this in `arise-specs/.appse/skills-config.yaml`? I'll add a `design` block
> from the template — it also holds the name of the design-system file. Nothing is saved yet."

On yes: add the block from `references/skills-config.design.template.yaml`, show the diff,
save. Never touch any other block in the file. Never put a password, key or token in it.
On no: use the answer for this run only, and say so.

## 4. Find the design system

Two halves. Both come from arise-specs — never from memory.

**The rules** — read `design.system.doc` and `design.system.layout` (defaults:
`handbook/design-system/index.md` and `layout.md`). Missing → stop: "I can't find the design
system in the handbook at `{path}`."

**The file in the tool** — `design.system.file`:

| Tool | The value is | Open it with |
|---|---|---|
| Paper | the file's name | `list_resources` → find by name → read its tokens with `get_tokens` |
| Figma | the library file's URL | take the file key from the URL → `create_session` → `get_libraries`, `get_variable_defs`, `search_design_system` |

`design.system.file` empty →

> "arise-specs does not name the design-system file in {tool} yet. Which file holds the
> tokens and components? {Paper: 'Give me its name.' · Figma: 'Paste its link.'}"

Offer to save the answer in `skills-config.yaml` the same way as step 3.

No design-system file exists in the tool at all → say so, and go on with the handbook rules
only. `ds-design` then sets up tokens from `handbook/design-system/index.md` in the working
file (see the tool file) — after the user says yes.

**The working file** — `design.product_file` is where feature screens are drawn. Empty → ask
which file, offer to save it. `ds-review` reads whichever file the design note links to.

## 5. Report

One short message — tool, connected or not, design-system doc, design-system file, working
file. Then load `references/paper.md` or `references/figma.md`.

## Rules

- One tool per team. The setting decides, not what is connected on this machine.
- The check is read-only. The only thing it may save is the `design` block, after a yes.
- File names and links go in the config; node ids and tokens never do.
- If the user names a tool that differs from the setting ("draw this in Figma" when the
  setting is Paper), say what the setting is and ask before going on. A one-off is fine on
  a clear yes; do not change the setting unless asked.
