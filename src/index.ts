import { Command } from "commander";


const program = new Command();

program.version("1.0.0").description("git commit helper");

program.option("-d,--debug", "开启调试模式");
