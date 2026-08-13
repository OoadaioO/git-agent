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

Default provider is `ollama`.
Legacy env vars `OLLAMA_HOST` and `OLLAMA_MODEL` are still supported.

### Ollama

```bash
GIT_AGENT_PROVIDER=ollama
GIT_AGENT_MODEL=llama3.2
GIT_AGENT_URL=http://127.0.0.1:11434
```

### OpenAI

```bash
GIT_AGENT_PROVIDER=openai
GIT_AGENT_MODEL=gpt-4o-mini
GIT_AGENT_URL=https://api.openai.com/v1
GIT_AGENT_API_KEY=your-api-key
```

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
