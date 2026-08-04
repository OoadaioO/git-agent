## Context

The project is a TypeScript Node CLI with `commander` already initialized in `src/index.ts` and LangChain chat model wrappers in `src/base/model.ts` and `src/base/chain.ts`. The new behavior should stay small and fit the current structure: run local git commands, summarize staged changes with the existing chat chain, and commit with the generated message.

## Goals / Non-Goals

**Goals:**

- Provide a CLI command that works from the current directory by default and accepts an optional target path.
- Generate a one-line commit message from staged git changes only.
- Commit using the generated message when staged changes exist.
- Provide `--dry-run` for inspecting the generated message without committing.
- Preserve `--debug` for useful command and prompt diagnostics.

**Non-Goals:**

- Do not read or support `.git-template` in this change.
- Do not stage files automatically.
- Do not summarize unstaged or untracked changes.
- Do not add interactive confirmation prompts.
- Do not introduce a new AI provider or configuration system.

## Decisions

1. Use staged changes as the only commit source.

   The tool will inspect `git diff --cached` and commit only what is already staged. This avoids accidentally committing unrelated local edits. The alternative, automatically running `git add -A`, was rejected for the MVP because it makes the command less predictable.

2. Stop early when no staged changes exist.

   The CLI will detect an empty staged diff and print a clear instruction to run `git add .`. This is more explicit than generating a message from `git status` alone, because the commit operation would have nothing to commit.

3. Use an internal prompt.

   The generated prompt will instruct the model to return only a single commit message line, with no Markdown or explanation. Template customization is intentionally deferred.

4. Use local git commands through Node process execution.

   Git remains the source of truth for repository detection, staged diff collection, and committing. This avoids adding a git library dependency and keeps behavior aligned with the installed git CLI.

5. Make `--dry-run` side-effect free.

   Dry-run will validate the repository, inspect staged changes, and generate the message, but it will not call `git commit`.

## Risks / Trade-offs

- Large staged diffs can exceed model context or produce weak summaries -> include `git diff --cached --stat` and the staged diff in the prompt, and keep the prompt strict about one-line output.
- AI output can include quotes, Markdown, or extra explanation -> sanitize the response to the first non-empty line and strip wrapping quotes.
- Git commit can fail due to hooks, identity configuration, or repository state -> surface git stderr and exit with a non-zero status.
- Model configuration can be missing or unreachable -> surface the model error and avoid running `git commit`.
