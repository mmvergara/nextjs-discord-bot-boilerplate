import { generateKeyPairSync, sign } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyInteractionRequest } from "./verify-request";

const { publicKey, privateKey } = generateKeyPairSync("ed25519");
const publicKeyHex = Buffer.from(publicKey.export({ format: "jwk" }).x!, "base64url").toString("hex");

function signedRequest(body: string, { tamper = false } = {}) {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = sign(null, Buffer.from(timestamp + body), privateKey).toString("hex");
  return new Request("http://localhost/api/discord-bot/interactions", {
    method: "POST",
    headers: { "x-signature-ed25519": signature, "x-signature-timestamp": timestamp },
    body: tamper ? body + " " : body,
  });
}

describe("verifyInteractionRequest", () => {
  it("accepts a correctly signed request and parses the interaction", async () => {
    const result = await verifyInteractionRequest(signedRequest('{"type":1}'), publicKeyHex);
    expect(result).toEqual({ isValid: true, interaction: { type: 1 } });
  });

  it("rejects a body that does not match its signature", async () => {
    const result = await verifyInteractionRequest(signedRequest('{"type":1}', { tamper: true }), publicKeyHex);
    expect(result.isValid).toBe(false);
  });

  it("rejects a request without signature headers", async () => {
    const req = new Request("http://localhost", { method: "POST", body: '{"type":1}' });
    expect((await verifyInteractionRequest(req, publicKeyHex)).isValid).toBe(false);
  });

  it("rejects a malformed signature", async () => {
    const req = new Request("http://localhost", {
      method: "POST",
      headers: { "x-signature-ed25519": "not-hex", "x-signature-timestamp": "0" },
      body: '{"type":1}',
    });
    expect((await verifyInteractionRequest(req, publicKeyHex)).isValid).toBe(false);
  });
});
