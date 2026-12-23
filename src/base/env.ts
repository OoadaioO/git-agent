import dotenv from "dotenv";

dotenv.config();

export function getModelName() {
  const model = process.env.GIT_AGENT_MODEL?.trim();
  if (!model) {
    throw new Error("Missing required environment variable: GIT_AGENT_MODEL");
  }
  return model;
}

export function getBaseUrl() {
  return process.env.GIT_AGENT_URL?.trim() || undefined;
}

export function getApiKey() {
  const apiKey = process.env.GIT_AGENT_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Missing required environment variable: GIT_AGENT_API_KEY");
  }
  return apiKey;
}
