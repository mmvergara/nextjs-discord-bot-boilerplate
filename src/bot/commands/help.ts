import { SlashCommandBuilder } from "@discordjs/builders";
import { InteractionResponseType } from "discord-api-types/v10";
import { defineCommand } from "@/bot/define-command";
import { commands } from "./index";

export default defineCommand({
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Returns a list of registered commands"),

  // Lists the Commands in the code, which match Discord's list once Registration has run.
  execute: () => ({
    type: InteractionResponseType.ChannelMessageWithSource,
    data: {
      embeds: [
        {
          color: 0x34d9d9,
          title: "Here are the list of registered commands \n ​",
          fields: commands.map((c) => ({
            name: "/" + c.data.name,
            value: c.data.description + "\n ​",
          })),
        },
      ],
    },
  }),
});
