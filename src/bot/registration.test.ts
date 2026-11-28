import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { echoCommands, stubDiscordApi } from "../../test/discord-api-stub";
import { fakeCommands } from "../../test/fake-commands";
import { registerCommands } from "./registration";

vi.mock("@/bot/commands", async () => ({
  commands: (await import("../../test/fake-commands")).fakeCommands,
}));

describe("registerCommands", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_APPLICATION_ID", "app-1");
    vi.stubEnv("BOT_TOKEN", "bot-token");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("overwrites the global command list with every Command's definition", async () => {
    const fetchMock = stubDiscordApi(echoCommands);

    await registerCommands();

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://discord.com/api/v10/applications/app-1/commands");
    expect(init?.method).toBe("PUT");
    expect(JSON.parse(String(init?.body))).toEqual(fakeCommands.map((c) => c.data.toJSON()));
  });

  it("authenticates as the bot", async () => {
    const fetchMock = stubDiscordApi(echoCommands);

    await registerCommands();

    const headers = new Headers(fetchMock.mock.calls[0][1]?.headers);
    expect(headers.get("authorization")).toBe("Bot bot-token");
  });

  it("registers to a single server when given a guild ID", async () => {
    const fetchMock = stubDiscordApi(echoCommands);

    await registerCommands({ guildId: "guild-9" });

    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://discord.com/api/v10/applications/app-1/guilds/guild-9/commands"
    );
  });

  it("fails when Discord rejects the request", async () => {
    stubDiscordApi(() => new Response('{"message":"401: Unauthorized"}', { status: 401 }));

    await expect(registerCommands()).rejects.toThrow(/Discord API 401/);
  });
});
