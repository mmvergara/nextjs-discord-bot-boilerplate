import { loadEnvConfig } from "@next/env";
import { registerCommands } from "@/bot/registration";

// Load .env, .env.local, etc. with the same precedence Next.js uses.
loadEnvConfig(process.cwd());

const guildId = process.env.DEV_GUILD_ID || undefined;

registerCommands({ guildId })
  .then((registered) => {
    const scope = guildId ? `guild ${guildId}` : "globally";
    console.log(`Registered ${registered.length} commands ${scope}:`);
    for (const c of registered) console.log(`  /${c.name}`);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
