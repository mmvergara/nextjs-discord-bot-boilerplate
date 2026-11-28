import { InteractionResponseType, InteractionType } from "discord-api-types/v10";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { publicKeyHex, signedRequest } from "../../../../../test/discord";
import { POST } from "./route";

vi.mock("@/bot/commands", async () => ({
  commands: (await import("../../../../../test/fake-commands")).fakeCommands,
}));

const slashCommand = (name: string) => ({
  type: InteractionType.ApplicationCommand,
  id: "1",
  application_id: "1",
  token: "t",
  version: 1,
  data: { type: 1, id: "1", name },
});

describe("POST /api/discord-bot/interactions", () => {
  beforeEach(() => {
    vi.stubEnv("PUBLIC_KEY", publicKeyHex);
  });

  it("answers Discord's signed ping check with a pong", async () => {
    const res = await POST(signedRequest({ type: InteractionType.Ping }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ type: InteractionResponseType.Pong });
  });

  it("dispatches a signed slash command to its Command", async () => {
    const res = await POST(signedRequest(slashCommand("greet")));
    expect(await res.json()).toEqual({
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { content: "hi" },
    });
  });

  it("rejects a request whose body does not match its signature", async () => {
    const res = await POST(signedRequest({ type: InteractionType.Ping }, { tamper: true }));
    expect(res.status).toBe(401);
  });

  it("rejects a request without signature headers", async () => {
    const res = await POST(
      new Request("http://localhost/api/discord-bot/interactions", {
        method: "POST",
        body: JSON.stringify({ type: InteractionType.Ping }),
      })
    );
    expect(res.status).toBe(401);
  });
});
