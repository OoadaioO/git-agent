import { ChatOpenAI } from "@langchain/openai";
import { getApiKey, getBaseUrl, getModelName } from "./env.js";

export function createChatModel() {
  const model = getModelName();
  const baseUrl = getBaseUrl();
  const apiKey = getApiKey();

  return new ChatOpenAI({
    model,
    temperature: 0,
    maxRetries: 2,
    apiKey,
    configuration: baseUrl ? { baseURL: baseUrl } : undefined,
  });
}

export const chat = createChatModel();
