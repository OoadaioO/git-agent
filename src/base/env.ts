import dotenv from "dotenv";

dotenv.config();

export const ollamaHost = process.env.OLLAMA_HOST;

export const chatModel = process.env.OLLAMA_MODEL;

export const ocrModel = process.env.OLLAMA_OCR_MODEL;

