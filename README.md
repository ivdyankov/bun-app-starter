# bun-app-starter

Template for new Bun apps: oxlint, fallow, Claude Code hooks, a dev container and an example test.

## Use it

```bash
bun create ivdyankov/bun-app-starter my-app
```

Or click **Use this template** on GitHub, then open the new repo in a Codespace.

## Commands

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `bun run index.ts`  | Run the app                                      |
| `bun test`          | Run the tests (coverage must be 95% of lines)    |
| `bun run lint`      | Lint with oxlint                                 |
| `bun run fallow`    | Find dead code, duplicate code and complex code  |
| `bun run typecheck` | Type check with `bun check`                      |
| `bun fmt`           | Format the code                                  |

## What is in it

- `bunfig.toml`: format, test and install settings. Tests run in random order, and coverage must be at least 95% of lines and 90% of functions.
- `.oxlintrc.json`: lint rules.
- `.claude/settings.json`: after each edit, Claude Code runs oxlint and fallow and sees the errors.
- `.devcontainer/devcontainer.json`: Bun 1.4.4 and git for GitHub Codespaces.
- `src/hello.ts` and `src/hello.test.ts`: an example function and its test.
