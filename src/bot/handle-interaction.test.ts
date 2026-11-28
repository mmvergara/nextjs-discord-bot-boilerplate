import {
  APIInteraction,
  ApplicationCommandType,
  InteractionResponseType,
  InteractionType,
  MessageFlags,
} from "discord-api-types/v10";
import { SlashCommandBuilder } from "@discordjs/builders";
import { describe, expect, it } from "vitest";
import { defineCommand } from "./define-command";
import { handleInteraction } from "./handle-interaction";

const greet = defineCommand({
  data: new SlashCommandBuilder().setName("greet").setDescription("Says hi"),
  execute: () => ({
    type: InteractionResponseType.ChannelMessageWithSource,
    data: { content: "hi" },
  }),
});

const broken = defineCommand({
  data: new SlashCommandBuilder().setName("broken").setDescription("Always fails"),
  execute: () => {
    throw new Error("boom");
  },
});

const commands = [greet, broken];

const slashCommand = (name: string) =>
  ({
    type: InteractionType.ApplicationCommand,
    data: { type: ApplicationCommandType.ChatInput, name, id: "1" },
  }) as unknown as APIInteraction;

describe("handleInteraction", () => {
  it("answers Discord's ping check with a pong", async () => {
    const res = await handleInteraction({ type: InteractionType.Ping } as APIInteraction, commands);
    expect(await res.json()).toEqual({ type: InteractionResponseType.Pong });
  });

  it("dispatches a slash command by its registered name", async () => {
    const res = await handleInteraction(slashCommand("greet"), commands);
    expect(await res.json()).toEqual({
      type: InteractionResponseType.ChannelMessageWithSource,
      data: { content: "hi" },
    });
  });

  it("replies privately when the command is not in the code", async () => {
    const res = await handleInteraction(slashCommand("removed"), commands);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.data.content).toBe("Unknown command: /removed");
    expect(body.data.flags).toBe(MessageFlags.Ephemeral);
  });

  it("replies privately when a command throws", async () => {
    const res = await handleInteraction(slashCommand("broken"), commands);
    const body = await res.json();
    expect(body.data.flags).toBe(MessageFlags.Ephemeral);
  });

  it("rejects interaction types the bot does not handle", async () => {
    const res = await handleInteraction(
      { type: InteractionType.MessageComponent } as APIInteraction,
      commands
    );
    expect(res.status).toBe(400);
  });
});
