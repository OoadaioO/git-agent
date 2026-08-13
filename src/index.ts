#!/usr/bin/env node

import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { promisify } from "node:util";
import { Command } from "commander";

const execFileAsync = promisify(execFile);
const MAX_DIFF_CHARS = 120_000;
const MIN_NODE_MAJOR = 20;
const COMMIT_MESSAGE_PROMPT = `You are generating a git commit message.
Return exactly one concise commit message line in Chinese.
Do not include Markdown, quotes, explanations, alternatives, or code fences.
Prefer this style when possible: 类型: 中文简述
Use one of these types when appropriate: feat, fix, docs, refactor, test, chore.
Base the message only on the staged git changes below.

Staged diff stat:
{stat}

Staged diff:
{diff}`;

type CliOptions = {
  debug?: boolean;
  dryRun?: boolean;
  noVerify?: boolean;
};

type GitResult = {
  stdout: string;
  stderr: string;
};

type GitError = Error & {
  stdout?: string;
  stderr?: string;
  code?: number | string;
};

function debugLog(enabled: boolean, label: string, value?: unknown) {
  if (!enabled) return;

  console.log(`--- ${label} ---`);
  if (value !== undefined) {
    console.log(value);
  }
}

function resolveTargetPath(inputPath?: string) {
  return resolve(inputPath ?? process.cwd());
}

function assertSupportedNodeVersion() {
  const major = Number(process.versions.node.split(".")[0]);

  if (major >= MIN_NODE_MAJOR) {
    return;
  }

  throw new Error(
    `git-agent requires Node.js ${MIN_NODE_MAJOR} or newer. Current Node.js version is ${process.version}. ` +
      "If this only happens inside git hooks, make sure the hook PATH uses the same Node.js version as your shell, or run `git-agent --no-verify` when you intentionally want to skip hooks.",
  );
}

async function runGit(
  cwd: string,
  args: string[],
  debug = false,
): Promise<GitResult> {
  debugLog(debug, "git command", `git ${args.join(" ")}`);

  try {
    const { stdout, stderr } = await execFileAsync("git", args, {
      cwd,
      maxBuffer: 20 * 1024 * 1024,
    });

    return {
      stdout: String(stdout),
      stderr: String(stderr),
    };
  } catch (error) {
    const gitError = error as GitError;
    const message = gitError.stderr || gitError.message;
    throw new Error(message.trim());
  }
}

async function getRepositoryRoot(targetPath: string, debug: boolean) {
  if (!existsSync(targetPath)) {
    throw new Error(`Path does not exist: ${targetPath}`);
  }

  const result = await runGit(targetPath, ["rev-parse", "--show-toplevel"], debug);
  return result.stdout.trim();
}

async function getStagedFiles(repoRoot: string, debug: boolean) {
  const result = await runGit(
    repoRoot,
    ["diff", "--cached", "--name-only"],
    debug,
  );

  return result.stdout
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

async function collectStagedContext(repoRoot: string, debug: boolean) {
  const [stat, diff] = await Promise.all([
    runGit(repoRoot, ["diff", "--cached", "--stat"], debug),
    runGit(repoRoot, ["diff", "--cached"], debug),
  ]);

  return {
    stat: stat.stdout.trim(),
    diff: truncateDiff(diff.stdout.trim()),
  };
}

function truncateDiff(diff: string) {
  if (diff.length <= MAX_DIFF_CHARS) {
    return diff;
  }

  return `${diff.slice(0, MAX_DIFF_CHARS)}\n\n[Diff truncated to ${MAX_DIFF_CHARS} characters]`;
}

function buildCommitPrompt(stat: string, diff: string) {
  return COMMIT_MESSAGE_PROMPT
    .replace("{stat}", stat || "(no stat output)")
    .replace("{diff}", diff || "(no diff output)");
}

function sanitizeCommitMessage(response: string) {
  const cleaned = response
    .replace(/```[a-z]*\s*/gi, "")
    .replace(/```/g, "")
    .trim();
  const line = cleaned
    .split("\n")
    .map((item) => item.trim())
    .find(Boolean);

  if (!line) {
    throw new Error("AI returned an empty commit message.");
  }

  const message = line
    .replace(/^["'`]+|["'`]+$/g, "")
    .trim();

  if (!message) {
    throw new Error("AI returned an empty commit message.");
  }

  return message;
}

async function generateCommitMessage(
  stat: string,
  diff: string,
  debug: boolean,
) {
  const prompt = buildCommitPrompt(stat, diff);
  debugLog(debug, "ai prompt", prompt);

  try {
    const { chatChain } = await import("./base/chain.js");
    const response = await chatChain.invoke(prompt);
    debugLog(debug, "ai response", response);
    return sanitizeCommitMessage(String(response));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to generate commit message: ${message}`);
  }
}

async function commitChanges(
  repoRoot: string,
  message: string,
  noVerify: boolean,
  debug: boolean,
) {
  const args = ["commit"];

  if (noVerify) {
    args.push("--no-verify");
  }

  args.push("-m", message);
  await runGit(repoRoot, args, debug);
}

async function main() {
  const program = new Command();

  program
    .version("1.0.0")
    .description("git commit helper")
    .argument("[path]", "git repository path")
    .option("--dry-run", "generate and print the commit message without committing")
    .option("--no-verify", "pass --no-verify to git commit and skip pre-commit/commit-msg hooks")
    .option("-d, --debug", "enable debug output");

  program.parse(process.argv);

  const options = program.opts<CliOptions>();
  const targetPath = resolveTargetPath(program.args[0]);
  const debug = Boolean(options.debug);

  debugLog(debug, "target path", targetPath);

  try {
    assertSupportedNodeVersion();

    const repoRoot = await getRepositoryRoot(targetPath, debug);
    debugLog(debug, "repository root", repoRoot);

    const stagedFiles = await getStagedFiles(repoRoot, debug);
    debugLog(debug, "staged files", stagedFiles.join("\n"));

    if (stagedFiles.length === 0) {
      console.log("No staged changes found. Run `git add .` first.");
      return;
    }

    const { stat, diff } = await collectStagedContext(repoRoot, debug);
    const message = await generateCommitMessage(stat, diff, debug);

    if (options.dryRun) {
      console.log(message);
      return;
    }

    await commitChanges(repoRoot, message, Boolean(options.noVerify), debug);
    console.log(message);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    process.exitCode = 1;
  }
}

await main();
