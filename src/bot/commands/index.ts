import type { Command } from "@/bot/define-command";
import example from "./example";
import help from "./help";
import ping from "./ping";

// Every Command the bot offers. A new Command file must be added here to be registered and dispatched.
export const commands: readonly Command[] = [help, ping, example];
