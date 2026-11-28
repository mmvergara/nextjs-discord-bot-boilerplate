import { config } from "@/bot/config";
import { verifyInteractionRequest } from "@/bot/discord/verify-request";
import { handleInteraction } from "@/bot/handle-interaction";

// The Interaction Endpoint: Discord delivers every Interaction here.
export async function POST(req: Request) {
  const result = await verifyInteractionRequest(req, config.publicKey);
  if (!result.isValid) {
    return new Response("Invalid request signature", { status: 401 });
  }
  return handleInteraction(result.interaction);
}
