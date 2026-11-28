import { beforeEach, describe, expect, it, vi } from "vitest";
import { isAuthorizedRegistration } from "./registration-key";

const request = (authorization?: string) =>
  new Request("http://localhost/api/discord-bot/register-commands", {
    method: "POST",
    headers: authorization ? { authorization } : {},
  });

describe("isAuthorizedRegistration", () => {
  beforeEach(() => {
    vi.stubEnv("REGISTER_COMMANDS_KEY", "correct-key");
  });

  it("accepts the Register Commands Key as a bearer token", () => {
    expect(isAuthorizedRegistration(request("Bearer correct-key"))).toBe(true);
  });

  it("rejects a wrong key, a missing header and a non-bearer header", () => {
    expect(isAuthorizedRegistration(request("Bearer wrong"))).toBe(false);
    expect(isAuthorizedRegistration(request())).toBe(false);
    expect(isAuthorizedRegistration(request("correct-key"))).toBe(false);
  });
});
