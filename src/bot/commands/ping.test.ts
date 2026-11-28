import type { APIChatInputApplicationCommandInteraction } from "discord-api-types/v10";
import { describe, expect, it } from "vitest";
import ping from "./ping";

const run = (fields: object) =>
  ping.execute(fields as APIChatInputApplicationCommandInteraction);

describe("/ping", () => {
  it("names the member when used in a server", async () => {
    expect(await run({ member: { user: { username: "alice" } } })).toMatchObject({
      data: { content: "pong! alice" },
    });
  });

  it("names the user when used in a DM", async () => {
    expect(await run({ user: { username: "bob" } })).toMatchObject({
      data: { content: "pong! bob" },
    });
  });
});
