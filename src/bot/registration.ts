import type { RESTPutAPIApplicationCommandsResult } from "discord-api-types/v10";
import { config } from "@/bot/config";
import { commands } from "@/bot/commands";
import { discordFetch } from "@/bot/discord/api";

// Replaces Discord's list of Commands with the ones in the code. With a guild ID, only that server is
// updated, which takes effect immediately; global updates can take a while to reach every server.
export function registerCommands(options: { guildId?: string } = {}) {
  const base = `/applications/${config.applicationId}`;
  const path = options.guildId
    ? `${base}/guilds/${options.guildId}/commands`
    : `${base}/commands`;

  return discordFetch<RESTPutAPIApplicationCommandsResult>(path, {
    method: "PUT",
    body: JSON.stringify(commands.map((c) => c.data.toJSON())),
  });
}
