import {
  APIChatInputApplicationCommandInteraction,
  APIInteraction,
  APIInteractionResponse,
  ApplicationCommandType,
  InteractionResponseType,
  InteractionType,
  MessageFlags,
} from "discord-api-types/v10";
import type { Command } from "@/bot/define-command";
import { commands as allCommands } from "@/bot/commands";

const ephemeral = (content: string): APIInteractionResponse => ({
  type: InteractionResponseType.ChannelMessageWithSource,
  data: { content, flags: MessageFlags.Ephemeral },
});

// Turns a verified Interaction into the HTTP response Discord expects.
export async function handleInteraction(
  interaction: APIInteraction,
  commands: readonly Command[] = allCommands
): Promise<Response> {
  if (interaction.type === InteractionType.Ping) {
    return Response.json({ type: InteractionResponseType.Pong });
  }

  if (
    interaction.type !== InteractionType.ApplicationCommand ||
    interaction.data.type !== ApplicationCommandType.ChatInput
  ) {
    return new Response("Unsupported interaction type", { status: 400 });
  }

  const name = interaction.data.name;
  const command = commands.find((c) => c.data.name === name);
  // Happens when a Command was removed from the code but Registration has not run since.
  if (!command) {
    return Response.json(ephemeral(`Unknown command: /${name}`));
  }

  try {
    const chatInput = interaction as APIChatInputApplicationCommandInteraction;
    return Response.json(await command.execute(chatInput));
  } catch (error) {
    console.error(`Command /${name} failed:`, error);
    return Response.json(ephemeral("Something went wrong running that command."));
  }
}
