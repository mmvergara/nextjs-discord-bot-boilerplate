import { describe, expect, it } from "vitest";
import { publicKeyHex, signedRequest } from "../../../test/discord";
import { verifyInteractionRequest } from "./verify-request";

describe("verifyInteractionRequest", () => {
  it("accepts a correctly signed request and parses the interaction", async () => {
    const result = await verifyInteractionRequest(signedRequest({ type: 1 }), publicKeyHex);
    expect(result).toEqual({ isValid: true, interaction: { type: 1 } });
  });

  it("rejects a body that does not match its signature", async () => {
    const result = await verifyInteractionRequest(signedRequest({ type: 1 }, { tamper: true }), publicKeyHex);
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
