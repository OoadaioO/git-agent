import { chat, ocrChat } from "./model.js";
import { StringOutputParser } from "@langchain/core/output_parsers";

export const chatChain = chat.pipe(new StringOutputParser());

export const ocrChain = ocrChat.pipe(new StringOutputParser());
