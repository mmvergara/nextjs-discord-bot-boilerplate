import { SlashCommandBuilder } from "@discordjs/builders";
import { InteractionResponseType } from "discord-api-types/v10";
import { defineCommand } from "@/bot/define-command";

export default defineCommand({
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("pong's you back! (bot check)"),

  execute: (interaction) => ({
    type: InteractionResponseType.ChannelMessageWithSource,
    data: { content: `pong! ${(interaction.member?.user ?? interaction.user)?.username ?? ""}`.trim() },
  }),
});
