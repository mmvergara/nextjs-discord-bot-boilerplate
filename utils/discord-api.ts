import { RESTGetAPIApplicationCommandsResult } from "discord-api-types/v10";
import { BOT_TOKEN, CLIENT_APPLICATION_ID } from "../config";

const DISCORD_API = "https://discord.com/api/v10";

export async function discordFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(DISCORD_API + path, {
    ...init,
    headers: {
      Authorization: `Bot ${BOT_TOKEN}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    signal: AbortSignal.timeout(3000),
  });
  if (!res.ok) {
    throw new Error(`Discord API ${res.status}: ${await res.text()}`);
  }
  return (await res.json()) as T;
}

export const fetchBotCommands = () =>
  discordFetch<RESTGetAPIApplicationCommandsResult>(
    `/applications/${CLIENT_APPLICATION_ID}/commands`
  );
