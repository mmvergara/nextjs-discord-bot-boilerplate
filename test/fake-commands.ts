import { SlashCommandBuilder } from "@discordjs/builders";
import { InteractionResponseType } from "discord-api-types/v10";
import { defineCommand } from "@/bot/define-command";

// Commands that exist only in tests, so Engine tests never depend on the shipped Commands.
export const fakeCommands = [
  defineCommand({
    data: new SlashCommandBuilder().setName("greet").setDescription("Says hi"),
    execute: () => ({
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { content: "hi" },
    }),
  }),
  defineCommand({
    data: new SlashCommandBuilder().setName("echo").setDescription("Echoes text"),
    execute: () => ({
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { content: "echo" },
    }),
  }),
];
