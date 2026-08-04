import { StringOutputParser } from "@langchain/core/output_parsers";
import { chat } from "./model.js";

export const chatChain = chat.pipe(new StringOutputParser());
