import type {
  APIApplicationCommandInteraction,
  APIInteractionResponse,
} from "discord-api-types/v10";

export type executeCommand = (
  interaction: APIApplicationCommandInteraction
) => Promise<APIInteractionResponse>;
