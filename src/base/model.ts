import { ChatOllama } from "@langchain/ollama";
import { chatModel, ocrModel, ollamaHost } from "./env.js";
import { ChatOpenAI } from "@langchain/openai";

// export const chat = new ChatOllama({
//   baseUrl: ollamaHost,
//   model: chatModel,
//   temperature: 0,
//   think: false,
// });

export const chat = new ChatOpenAI({
  model: chatModel,
  temperature: 0,
  maxTokens: undefined,
  timeout: undefined,
  maxRetries: 2,
  apiKey: "123",
  configuration: {
    baseURL: ollamaHost,
  },
});

export const ocrChat = new ChatOpenAI({
  model: ocrModel,
  temperature: 0,
  maxTokens: undefined,
  timeout: undefined,
  maxRetries: 2,
  apiKey: "123",
  configuration: {
    baseURL: ollamaHost,
  },
});
