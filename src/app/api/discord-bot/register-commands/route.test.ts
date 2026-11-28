import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { echoCommands, stubDiscordApi } from "../../../../../test/discord-api-stub";
import { POST } from "./route";

vi.mock("@/bot/commands", async () => ({
  commands: (await import("../../../../../test/fake-commands")).fakeCommands,
}));

const request = (key?: string) =>
  new Request("http://localhost/api/discord-bot/register-commands", {
    method: "POST",
    headers: key ? { authorization: `Bearer ${key}` } : {},
  });

describe("POST /api/discord-bot/register-commands", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_APPLICATION_ID", "app-1");
    vi.stubEnv("BOT_TOKEN", "bot-token");
    vi.stubEnv("REGISTER_COMMANDS_KEY", "correct-key");
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("registers the Commands and returns their names", async () => {
    stubDiscordApi(echoCommands);

    const res = await POST(request("correct-key"));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ error: null, registered: ["greet", "echo"] });
  });

  it("refuses a wrong key without contacting Discord", async () => {
    const fetchMock = stubDiscordApi(echoCommands);

    const res = await POST(request("wrong-key"));

    expect(res.status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports a failure when Discord rejects the registration", async () => {
    stubDiscordApi(() => new Response("{}", { status: 500 }));

    const res = await POST(request("correct-key"));

    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Registration failed" });
  });
});
