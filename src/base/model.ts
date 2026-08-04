import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from "@langchain/openai";
import { getApiKey, getBaseUrl, getModelName, getProvider } from "./env.js";

function normalizeOllamaBaseUrl(baseUrl: string) {
  return baseUrl.replace(/\/v1\/?$/, "");
}

export function createChatModel() {
  const provider = getProvider();
  const model = getModelName();
  const baseUrl = getBaseUrl();

  if (provider === "openai") {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw new Error(
        "Missing required environment variable for OpenAI provider: GIT_AGENT_API_KEY or OPENAI_API_KEY",
      );
    }

    return new ChatOpenAI({
      model,
      temperature: 0,
      maxRetries: 2,
      apiKey,
      configuration: baseUrl ? { baseURL: baseUrl } : undefined,
    });
  }

  const ollamaBaseUrl = baseUrl ? normalizeOllamaBaseUrl(baseUrl) : "http://127.0.0.1:11434";

  return new ChatOllama({
    model,
    temperature: 0,
    baseUrl: ollamaBaseUrl,
  });
}

export const chat = createChatModel();
