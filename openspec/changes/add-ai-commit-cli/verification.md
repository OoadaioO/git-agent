## Automated Checks

- `npm run build`
- `openspec validate add-ai-commit-cli --strict`

## Manual Checks Performed

- `node dist/index.js /private/tmp`
  - Verified an invalid repository path exits before model generation or commit.
- `node dist/index.js --debug`
  - Verified debug output includes target path, git commands, repository root, and staged-file detection.
  - Verified a repository with no staged changes prints a `git add .` instruction and exits without committing.

## Manual Checks Requiring Model Access And Staged Changes

- Stage a small change, then run `node dist/index.js --dry-run`.
  - Expected: prints one generated commit message and does not run `git commit`.
- Stage a small change, then run `node dist/index.js`.
  - Expected: runs `git commit -m` with the generated message.
