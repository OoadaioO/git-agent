## ADDED Requirements

### Requirement: Target repository path
The CLI SHALL accept an optional path argument and SHALL use the current working directory when no path is provided.

#### Scenario: Uses current directory by default
- **WHEN** the CLI is executed without a path argument
- **THEN** the system uses the process current working directory as the target path

#### Scenario: Uses explicit path
- **WHEN** the CLI is executed with a path argument
- **THEN** the system uses that path as the target path for git operations

### Requirement: Git repository validation
The CLI SHALL verify that the target path is inside a git repository before collecting changes or committing.

#### Scenario: Target is not a git repository
- **WHEN** the target path is not inside a git repository
- **THEN** the system exits without invoking the AI model or running `git commit`

### Requirement: Staged change detection
The CLI SHALL generate commit messages only from staged git changes.

#### Scenario: Staged changes exist
- **WHEN** the target repository has staged changes
- **THEN** the system collects staged change information for AI summarization

#### Scenario: No staged changes exist
- **WHEN** the target repository has no staged changes
- **THEN** the system exits without invoking `git commit` and tells the user to run `git add .`

### Requirement: AI commit message generation
The CLI SHALL use the configured AI chat model and an internal prompt to generate a single-line commit message from staged changes.

#### Scenario: Message generated successfully
- **WHEN** staged changes exist and the AI model returns a response
- **THEN** the system uses a single sanitized non-empty line as the commit message

#### Scenario: Model generation fails
- **WHEN** staged changes exist but the AI model request fails
- **THEN** the system exits without invoking `git commit`

### Requirement: Commit staged changes
The CLI SHALL commit the staged changes with the generated commit message unless dry-run mode is enabled.

#### Scenario: Commit succeeds
- **WHEN** staged changes exist, the AI model returns a message, and dry-run mode is disabled
- **THEN** the system runs `git commit -m` with the generated message in the target repository

#### Scenario: Commit fails
- **WHEN** `git commit` returns a failure
- **THEN** the system surfaces the git error and exits with a non-zero status

### Requirement: Dry-run mode
The CLI SHALL support a dry-run mode that prints the generated commit message without committing.

#### Scenario: Dry-run with staged changes
- **WHEN** staged changes exist and dry-run mode is enabled
- **THEN** the system prints the generated commit message and does not invoke `git commit`

### Requirement: Debug mode
The CLI SHALL support debug mode for diagnostic output.

#### Scenario: Debug enabled
- **WHEN** debug mode is enabled
- **THEN** the system prints diagnostic information useful for troubleshooting the selected path, git commands, and AI prompt construction
