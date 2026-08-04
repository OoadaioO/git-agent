## Why

Developers currently need to inspect staged changes and write commit messages manually even when the repository already has enough context for a concise summary. This change adds a focused CLI flow that turns staged git changes into an AI-generated one-line commit message and commits them.

## What Changes

- Add a command-line flow that accepts an optional repository path and defaults to the current working directory.
- Validate that the target path is inside a git repository.
- Inspect staged changes only.
- Stop with a clear instruction to run `git add .` when no staged changes exist.
- Generate a one-line commit message using the existing AI chat model integration and an internal prompt.
- Commit staged changes with the generated message.
- Add a `--dry-run` option that prints the generated message without committing.
- Keep `--debug` available for diagnostic output.

## Capabilities

### New Capabilities

- `ai-commit-cli`: CLI behavior for generating AI commit messages from staged git changes and committing them.

### Modified Capabilities

None.

## Impact

- Affected code: CLI entrypoint in `src/index.ts` and supporting helpers as needed.
- Affected systems: local git command execution and existing LangChain chat model configuration.
- No new external service is required beyond the model endpoint already configured by the project environment.
