# git-agent

AI-powered git commit helper. The CLI reads staged git changes, asks the configured AI model to generate a one-line commit message, and commits the staged changes.

Generated commit messages are written in Chinese.

## Usage

```bash
git-agent
git-agent ./path/to/repo
git-agent --dry-run
git-agent --no-verify
git-agent --debug
```

The tool only commits staged changes. If no staged changes exist, run:

```bash
git add .
```

Then run `git-agent` again.

Use `--no-verify` when you intentionally want `git-agent` to skip repository
`pre-commit` and `commit-msg` hooks:

```bash
git-agent --no-verify
```

If hooks fail with syntax errors such as `Unexpected token '??='`, make sure the
hook environment uses Node.js 20 or newer. `git-agent` and its LangChain
dependencies require Node.js 20+.

## Model Provider

The CLI uses an OpenAI-compatible API. Configure the model and API key:

```bash
GIT_AGENT_MODEL=gpt-4o-mini
GIT_AGENT_API_KEY=your-api-key
```

To use another OpenAI-compatible service, also set its API root URL (usually ending with `/v1`):

```bash
GIT_AGENT_MODEL=your-model
GIT_AGENT_URL=https://your-provider.example.com/v1
GIT_AGENT_API_KEY=your-api-key
```

If `GIT_AGENT_URL` is omitted, the default OpenAI endpoint is used. `GIT_AGENT_MODEL` and `GIT_AGENT_API_KEY` are required. For a local service that does not validate authentication, set a non-empty placeholder value such as `GIT_AGENT_API_KEY=local`.

## Build

Install dependencies, then build the TypeScript source:

```bash
npm install
npm run build
```

The compiled CLI is generated at:

```bash
dist/index.js
```

## Package For Local Testing

Create a local npm package tarball:

```bash
npm run build
npm pack
```

This creates a file like:

```bash
git-agent-1.0.0.tgz
```

Install the package globally from the tarball:

```bash
npm install -g ./git-agent-1.0.0.tgz
npm install -g ./git-agent-1.0.2.tgz --ignore-scripts # 覆盖失败的时候
```

Verify the CLI:

```bash
git-agent --help
git-agent --dry-run
```

Uninstall the global test package when needed:

```bash
npm uninstall -g git-agent
```

## Publish To npm

Before publishing, confirm `package.json` has a CLI `bin` entry:

```json
{
  "main": "dist/index.js",
  "bin": {
    "git-agent": "dist/index.js"
  }
}
```

Recommended publish settings:

```json
{
  "files": ["dist"],
  "scripts": {
    "build": "tsc",
    "prepublishOnly": "npm run build"
  }
}
```

Log in to npm:

```bash
npm login
```

Publish an unscoped package:

```bash
npm publish
```

If the package name is already taken, use a scoped package name in `package.json`:

```json
{
  "name": "@your-npm-username/git-agent"
}
```

Then publish it publicly:

```bash
npm publish --access public
```

## Install From npm

After publishing, install globally:

```bash
npm install -g git-agent
```

For a scoped package:

```bash
npm install -g @your-npm-username/git-agent
```

Then use it in any git repository:

```bash
git add .
git-agent
```

## Notes

- Do not publish `.env`; keep model endpoint configuration local.
- `dist` must exist before publishing because the CLI entry points to `dist/index.js`.
- `--dry-run` is useful before the first real commit because it generates the message without running `git commit`.
