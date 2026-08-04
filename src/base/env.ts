import dotenv from "dotenv";

dotenv.config();

export const ollamaHost = process.env.GIT_AGENT_URL;

export const chatModel = process.env.GIT_AGENT_MODEL;

export const ocrModel = process.env.OLLAMA_OCR_MODEL;

