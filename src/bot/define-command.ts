import type {
  APIChatInputApplicationCommandInteraction,
  APIInteractionResponse,
  RESTPostAPIChatInputApplicationCommandsJSONBody,
} from "discord-api-types/v10";

export type Command = {
  /** The slash command definition, usually a SlashCommandBuilder. */
  data: {
    readonly name: string;
    readonly description: string;
    toJSON(): RESTPostAPIChatInputApplicationCommandsJSONBody;
  };
  /** Produces the reply. Discord requires a reply within 3 seconds. */
  execute: (
    interaction: APIChatInputApplicationCommandInteraction
  ) => APIInteractionResponse | Promise<APIInteractionResponse>;
};

export const defineCommand = (command: Command): Command => command;
