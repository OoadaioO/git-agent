## 1. CLI Inputs

- [x] 1.1 Wire `commander` parsing for an optional path argument plus `--dry-run` and existing `--debug`.
- [x] 1.2 Resolve the target path to the provided path or current working directory.
- [x] 1.3 Propagate debug mode to existing diagnostic logging.

## 2. Git Operations

- [x] 2.1 Add helpers to run git commands in the target path and capture stdout/stderr.
- [x] 2.2 Validate the target path is inside a git repository before continuing.
- [x] 2.3 Detect whether staged changes exist using staged-only git commands.
- [x] 2.4 Collect staged change context from `git diff --cached --stat` and `git diff --cached`.
- [x] 2.5 Print a clear `git add .` instruction and exit without committing when no staged changes exist.

## 3. AI Message Generation

- [x] 3.1 Create the internal prompt for one-line commit message generation from staged changes.
- [x] 3.2 Invoke the existing chat chain to generate the commit message.
- [x] 3.3 Sanitize the AI response to one non-empty line suitable for `git commit -m`.
- [x] 3.4 Exit without committing and surface the error when AI generation fails.

## 4. Commit Flow

- [x] 4.1 Implement dry-run output that prints the generated message without invoking `git commit`.
- [x] 4.2 Implement `git commit -m` execution for staged changes when dry-run is disabled.
- [x] 4.3 Surface git commit failures and exit with a non-zero status.

## 5. Verification

- [x] 5.1 Add focused tests or manual verification steps for no staged changes, dry-run, invalid repository path, and successful commit flow.
- [x] 5.2 Run TypeScript build verification.
- [x] 5.3 Run OpenSpec validation for the change.
