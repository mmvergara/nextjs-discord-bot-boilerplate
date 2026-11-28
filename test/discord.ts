import { generateKeyPairSync, sign } from "node:crypto";

// A throwaway Ed25519 key pair standing in for a Discord application's signing key.
const { publicKey, privateKey } = generateKeyPairSync("ed25519");

export const publicKeyHex = Buffer.from(
  publicKey.export({ format: "jwk" }).x!,
  "base64url"
).toString("hex");

/** Builds a request signed the way Discord signs Interactions. */
export function signedRequest(body: unknown, { tamper = false } = {}) {
  const raw = typeof body === "string" ? body : JSON.stringify(body);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = sign(null, Buffer.from(timestamp + raw), privateKey).toString("hex");
  return new Request("http://localhost/api/discord-bot/interactions", {
    method: "POST",
    headers: { "x-signature-ed25519": signature, "x-signature-timestamp": timestamp },
    body: tamper ? raw + " " : raw,
  });
}
