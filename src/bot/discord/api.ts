import { config } from "@/bot/config";

const DISCORD_API = "https://discord.com/api/v10";

export async function discordFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(DISCORD_API + path, {
    ...init,
    headers: {
      Authorization: `Bot ${config.botToken}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`Discord API ${res.status}: ${await res.text()}`);
  }
  return (await res.json()) as T;
}
