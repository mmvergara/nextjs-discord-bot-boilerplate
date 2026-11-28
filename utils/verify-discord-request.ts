import {
  APIPingInteraction,
  APIApplicationCommandInteraction,
} from "discord-api-types/v10";
import { verifyKey } from "discord-interactions";

type Interaction = APIPingInteraction | APIApplicationCommandInteraction;

type VerifyDiscordRequestResult =
  | { isValid: false }
  | { isValid: true; interaction: Interaction };

export async function verifyInteractionRequest(
  request: Request,
  appPublicKey: string
): Promise<VerifyDiscordRequestResult> {
  const signature = request.headers.get("x-signature-ed25519");
  const timestamp = request.headers.get("x-signature-timestamp");
  if (!signature || !timestamp) return { isValid: false };

  const rawBody = await request.text();
  const isValid = await verifyKey(rawBody, signature, timestamp, appPublicKey).catch(() => false);
  if (!isValid) return { isValid: false };

  return { isValid: true, interaction: JSON.parse(rawBody) as Interaction };
}
