import { chatChain } from "./base/chain.js";
import { chatModel } from "./base/env.js";



const resp = await chatChain.invoke('你好，你是谁')
console.log(resp);
