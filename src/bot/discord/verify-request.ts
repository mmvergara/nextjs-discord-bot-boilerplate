import type { APIInteraction } from "discord-api-types/v10";
import { verifyKey } from "discord-interactions";

type VerifyResult =
  | { isValid: false }
  | { isValid: true; interaction: APIInteraction };

// Discord signs every Interaction; anything without a valid signature must be rejected.
export async function verifyInteractionRequest(
  request: Request,
  publicKey: string
): Promise<VerifyResult> {
  const signature = request.headers.get("x-signature-ed25519");
  const timestamp = request.headers.get("x-signature-timestamp");
  if (!signature || !timestamp) return { isValid: false };

  const rawBody = await request.text();
  const isValid = await verifyKey(rawBody, signature, timestamp, publicKey).catch(() => false);
  if (!isValid) return { isValid: false };

  return { isValid: true, interaction: JSON.parse(rawBody) as APIInteraction };
}
