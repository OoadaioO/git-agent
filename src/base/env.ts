import dotenv from "dotenv";

dotenv.config();

export type Provider = "ollama" | "openai";

export function getProvider(): Provider {
  const provider = process.env.GIT_AGENT_PROVIDER?.trim().toLowerCase();
  return provider === "openai" ? "openai" : "ollama";
}

export function getModelName() {
  const model =
    process.env.GIT_AGENT_MODEL?.trim() ||
    process.env.OLLAMA_MODEL?.trim() ||
    process.env.OPENAI_MODEL?.trim();
  if (!model) {
    throw new Error(
      "Missing required environment variable: GIT_AGENT_MODEL, OLLAMA_MODEL, or OPENAI_MODEL",
    );
  }
  return model;
}

export function getBaseUrl() {
  return (
    process.env.GIT_AGENT_URL?.trim() ||
    process.env.OPENAI_BASE_URL?.trim() ||
    process.env.OLLAMA_HOST?.trim()
  );
}

export function getApiKey() {
  return process.env.GIT_AGENT_API_KEY?.trim() || process.env.OPENAI_API_KEY?.trim();
}

export const chatModel = process.env.GIT_AGENT_MODEL;
