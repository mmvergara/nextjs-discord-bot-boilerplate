import { SlashCommandBuilder } from "@discordjs/builders";
import { InteractionResponseType } from "discord-api-types/v10";
import { defineCommand } from "@/bot/define-command";

// To add a Command:
//   1. Copy this file into src/bot/commands/ and give it a new name.
//   2. Change the name and description below.
//   3. Add it to the list in src/bot/commands/index.ts.
//   4. Run Registration (npm run register, or the form on the home page).
export default defineCommand({
  data: new SlashCommandBuilder()
    .setName("example")
    .setDescription("description of your command"),

  // The interaction object:
  // https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object
  //
  // Do your bot logic here; you can even connect to a database.
  // Discord requires a reply within 3 seconds.
  execute: async (interaction) => ({
    type: InteractionResponseType.ChannelMessageWithSource,
    data: {
      content: `Hello World! ${(interaction.member?.user ?? interaction.user)?.username ?? ""}`.trim(),
    },
  }),
});
