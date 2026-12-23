# tada

[![npm version](https://img.shields.io/npm/v/@taimoorchatha/tada.svg)](https://www.npmjs.com/package/@taimoorchatha/tada)
[![CI](https://github.com/taimoorchatha/tada/actions/workflows/ci.yml/badge.svg)](https://github.com/taimoorchatha/tada/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@taimoorchatha/tada.svg)](./LICENSE)

A keyboard-driven todo manager for the terminal, with a TUI, a CLI, and an MCP server so your AI coding assistant can read and update the same list.

![tada TUI demo](docs/demo/demo.gif)

## Install

Requires Node.js 20 or later.

```bash
npm install -g @taimoorchatha/tada
```

## Quick start

```bash
tada add "Write release notes" -s today   # add a todo, scheduled for today
tada                                      # open the TUI
tada init                                 # optional: give this repo its own .tada/ list
```

## Features

- **TUI** with All, Inbox, Today, Upcoming, Projects, Logbook and Search views, vim-style keys, and one-key undo.
- **CLI** for scripting and quick capture. IDs can be shortened to any unique prefix.
- **MCP server** (`tada mcp`) exposing 21 tools, so Claude Code and other MCP clients can manage your todos.
- **Subtasks, projects and areas**, plus tags, priorities, scheduled dates, deadlines and recurring todos.
- **Per-repo lists**: `tada init` creates a `.tada/` store in a project, like `.git/`. Outside one, tada uses `~/.tada/`.
- **Plain JSON storage** in `.tada/store.json`, with the previous state kept for undo.

## CLI

| Command | What it does |
|---|---|
| `tada` / `tada ui` | Open the TUI (prints the inbox when not in a terminal) |
| `tada init` | Create a `.tada/` store in the current directory |
| `tada add "title"` | Add a todo. Options: `-p <project>`, `-P <parent>` (subtask), `-t <tag>`, `-s <date>`, `-d <deadline>`, `--priority low\|medium\|high`, `--recur daily\|weekly\|monthly\|yearly`, `-n <notes>` |
| `tada ls` / `all` / `today` / `upcoming` | List the inbox, all open todos, today, or upcoming (`--sort created\|alpha\|due`) |
| `tada show <id>` | Show a todo or project in full |
| `tada done <id>` / `cancel <id>` | Complete or cancel a todo |
| `tada undo [id]` | Undo the last change, or reopen one todo |
| `tada edit <id>` | Change title, notes, tags, dates, priority or recurrence |
| `tada move <id> -p <project>` | Move to a project (`--inbox` to move back) |
| `tada reorder <id>` | Reorder with `--top`, `--bottom`, `--pos <n>`, `--before <id>` or `--after <id>` |
| `tada tag <id> <tags...>` / `untag` | Add or remove tags |
| `tada search <query>` | Search titles, notes and tags |
| `tada delete <id>` | Delete a todo and its subtasks (`-f` skips the prompt) |
| `tada project add\|ls\|show\|done\|reorder\|delete` | Manage projects (deleting one moves its todos to the inbox) |
| `tada area add\|ls\|delete` | Manage areas, which group projects |
| `tada stores` | List every tada store on this machine |

Add `-g` to any command to use the global `~/.tada/` store, or `-l` to require a local one. Dates accept `YYYY-MM-DD`, `today` or `tomorrow`.

## TUI keys

| Key | Action |
|---|---|
| `j` / `k` | Move down / up |
| `h` / `l`, `Tab` | Switch between sidebar and list |
| `1`-`7` | Jump to a view |
| `Enter` | Open detail, or expand a project or subtasks |
| `a` / `A` | Add a todo / add a subtask under the selected one |
| `d` | Mark done, or reopen |
| `e` | Edit |
| `w` | Schedule (`t` today, `T` tomorrow, `n` next week, `+`/`-` by a day, `]`/`[` by a week) |
| `!` | Cycle priority |
| `m` | Move to a project |
| `J` / `K` | Reorder down / up |
| `p` / `P` | New project / turn the selected todo into a project |
| `x` | Delete |
| `u` | Undo |
| `s` | Cycle sort (created, alpha, due) |
| `c` | Show or hide completed |
| `g` | Switch between local and global store |
| `/` | Search |
| `?` | Help |
| `Esc` / `q` | Close / quit |

The add bar understands inline syntax: `Ship hero section #design !high @today due:2026-03-01 p:launch`. Use `#tag`, `!low`/`!medium`/`!high` (or `!`, `!!`, `!!!`), `@today`, `@tomorrow` or `@YYYY-MM-DD`, `due:YYYY-MM-DD`, and `p:name` for a one-word project title.

## MCP server for Claude Code

Register tada for all your projects:

```bash
claude mcp add --scope user tada -- tada mcp
```

Or share it with a repo by adding `.mcp.json` at its root:

```json
{
  "mcpServers": {
    "tada": {
      "command": "tada",
      "args": ["mcp"]
    }
  }
}
```

The server uses the project's `.tada/` if it has one, otherwise `~/.tada/`, so the assistant sees the same list as your TUI.

Tools: `todo_add`, `todo_list`, `todo_update`, `todo_complete`, `todo_reopen`, `todo_cancel`, `todo_delete`, `todo_reorder`, `undo`, `project_create`, `project_list`, `project_show`, `project_complete`, `project_delete`, `area_create`, `area_list`, `area_delete`, `view_inbox`, `view_today`, `view_upcoming`, `search`.

## Contributing

Issues and pull requests are welcome.

```bash
git clone https://github.com/taimoorchatha/tada.git
cd tada
npm install
npm run dev -- ls   # run the CLI from source
npm run lint        # typecheck
npm test            # vitest
npm run build
```

Code lives in `src/core` (pure logic on an in-memory store), with `src/cli`, `src/tui` and `src/mcp` as thin layers over it. To re-record the demo GIF, see the comment at the top of `docs/demo/demo.tape`.

## License

[MIT](./LICENSE)
