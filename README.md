<div align="center">

<img src="./public/logo-new.svg" width="140" alt="Next.js Discord Bot Boilerplate logo" />

# Next.js Discord Bot Boilerplate

**Build a serverless Discord bot with Next.js and deploy it free on Vercel.**<br />
Slash commands run in Next.js route handlers, so there is no gateway connection and no server to keep online.

[![CI](https://github.com/mmvergara/nextjs-discord-bot-boilerplate/actions/workflows/ci.yml/badge.svg)](https://github.com/mmvergara/nextjs-discord-bot-boilerplate/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/github/license/mmvergara/nextjs-discord-bot-boilerplate?color=5865F2)](./LICENSE.md)
[![Stars](https://img.shields.io/github/stars/mmvergara/nextjs-discord-bot-boilerplate?style=flat&color=5865F2)](https://github.com/mmvergara/nextjs-discord-bot-boilerplate/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/mmvergara/nextjs-discord-bot-boilerplate?color=5865F2)](https://github.com/mmvergara/nextjs-discord-bot-boilerplate/commits/main)

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Discord](https://img.shields.io/badge/Discord-slash%20commands-5865F2?logo=discord&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploys%20on-Vercel-000000?logo=vercel&logoColor=white)

[Live demo](https://nextjs-discord-bot-boilerplate.vercel.app/) · [Quick start](#quick-start) · [Add a command](#add-a-slash-command) · [How it works](#how-it-works) · [FAQ](#faq)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmmvergara%2Fnextjs-discord-bot-boilerplate&env=NEXT_PUBLIC_APPLICATION_ID,PUBLIC_KEY,BOT_TOKEN,REGISTER_COMMANDS_KEY&envDescription=Application%20ID%2C%20public%20key%20and%20bot%20token%20from%20the%20Discord%20Developer%20Portal%2C%20plus%20a%20secret%20key%20of%20your%20choice%20for%20registering%20commands.&envLink=https%3A%2F%2Fdiscord.com%2Fdevelopers%2Fapplications&project-name=nextjs-discord-bot&repository-name=nextjs-discord-bot)

</div>

---

## Why

Most Discord bots hold a gateway connection open, so they need a server running 24/7. Discord can also deliver slash commands over HTTP to an **Interactions Endpoint**, and a Next.js route handler is a perfect fit for that.

**Next.js Discord Bot Boilerplate** is a free, open source starter that does the plumbing for you: request signature verification, command dispatch and command registration. You write each slash command as one TypeScript file, deploy to Vercel's free tier, and your bot answers in seconds.

## Features

- **Serverless Discord bot**: every slash command is an HTTP request to a Next.js route handler. Nothing to keep alive.
- **One file per slash command**: build it with `defineCommand` and `SlashCommandBuilder`, add it to the command list, done.
- **Verified requests**: each request is checked against your application's Ed25519 public key before any command runs.
- **One-click command registration** from the home page, or `npm run register` from your terminal, with instant per-server registration for development.
- **Secrets stay on the server**: the bot token and keys are never sent to the browser.
- **Typed end to end** with `discord-api-types` and TypeScript.
- **Tested**: Vitest covers signature verification, dispatch and registration, and CI runs lint, typecheck, tests and a production build.
- **Next.js 16 App Router and React 19**, deployable to Vercel or any host that runs Next.js.

## Quick start

Requires **Node.js 20.9+** and a Discord application from the [Discord Developer Portal](https://discord.com/developers/applications).

### 1. Clone and install

```bash
git clone https://github.com/mmvergara/nextjs-discord-bot-boilerplate.git
cd nextjs-discord-bot-boilerplate
npm install
cp .env.example .env.local
```

### 2. Set the environment variables

| Variable | Where to find it |
| --- | --- |
| `NEXT_PUBLIC_APPLICATION_ID` | Developer Portal → your app → **General Information** → Application ID |
| `PUBLIC_KEY` | Developer Portal → your app → **General Information** → Public Key |
| `BOT_TOKEN` | Developer Portal → your app → **Bot** → Reset Token |
| `REGISTER_COMMANDS_KEY` | Any secret you choose. It protects command registration. |
| `DEV_GUILD_ID` *(optional)* | A server ID. `npm run register` then registers there only, and changes appear instantly. |

### 3. Deploy

Use the **Deploy with Vercel** button above, or import the repository in Vercel and add the same environment variables.

### 4. Set the Interactions Endpoint URL

In the Developer Portal, open your app → **General Information** → **Interactions Endpoint URL** and enter:

```
https://your-domain/api/discord-bot/interactions
```

Discord sends a signed ping to check the URL before it saves.

![Interactions Endpoint URL setting in the Discord Developer Portal](https://github.com/mmvergara/nextjs-discord-bot-boilerplate/assets/104471209/8e83108c-058c-41a6-afd6-924d18baef2f)

### 5. Register your slash commands

Discord only shows commands after they are registered. Do this again whenever you add, rename or remove a command. Either:

- open your deployed site and submit your `REGISTER_COMMANDS_KEY`, or
- run `npm run register` locally.

### 6. Invite the bot

Open your deployed site and click **Add to server**.

## Add a slash command

1. Create a file in `src/bot/commands/`, for example `src/bot/commands/hello.ts`:

   ```ts
   import { SlashCommandBuilder } from "@discordjs/builders";
   import { InteractionResponseType } from "discord-api-types/v10";
   import { defineCommand } from "@/bot/define-command";

   export default defineCommand({
     data: new SlashCommandBuilder()
       .setName("hello")
       .setDescription("Says hello"),

     execute: (interaction) => ({
       type: InteractionResponseType.ChannelMessageWithSource,
       data: { content: `Hello, ${interaction.member?.user.username ?? "there"}!` },
     }),
   });
   ```

2. Add it to the list in `src/bot/commands/index.ts`:

   ```ts
   export const commands: readonly Command[] = [help, ping, example, hello];
   ```

3. Register your commands again (step 5 above).

> [!IMPORTANT]
> Discord expects a reply within **3 seconds**, so keep each command's work short.

## How it works

```
Discord ──POST──▶ /api/discord-bot/interactions
                   │
                   ├─ verify the Ed25519 signature   ✗ → 401
                   ├─ ping check                     → pong
                   └─ slash command → find it by name → run execute → reply
```

1. A user runs a slash command and Discord sends it to your **Interactions Endpoint** as a signed HTTP request.
2. The route handler verifies the signature with your public key and rejects anything unsigned.
3. The command is looked up by name in `src/bot/commands/index.ts` and its `execute` function builds the reply.
4. The reply goes back in the HTTP response. Unknown commands get a private "Unknown command" reply.

## Project structure

```
src/
├── app/
│   ├── api/discord-bot/
│   │   ├── interactions/route.ts       # Interactions Endpoint
│   │   └── register-commands/route.ts  # command registration from the home page
│   └── page.tsx                        # home page: invite link and registration form
├── bot/
│   ├── commands/                       # one file per slash command, plus index.ts
│   ├── discord/                        # Discord REST client and signature verification
│   ├── handle-interaction.ts           # dispatch
│   └── registration.ts                 # registers commands with Discord
scripts/register-commands.ts            # npm run register
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run register` | Register slash commands with Discord |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with TypeScript |
| `npm test` | Run the tests with Vitest |
| `npm run build` | Production build |

## Deployment

- **Vercel** (recommended): free tier, zero config. Use the button above or import the repository.
- **AWS Amplify**: `amplify.yml` is included.
- **Anywhere else** that runs Next.js 16 route handlers on Node.js 20.9+.

## FAQ

<details>
<summary><b>Can I host a Discord bot on Vercel for free?</b></summary>

Yes. Because this bot answers slash commands over HTTP instead of a gateway connection, it runs as ordinary Next.js route handlers, which fit within Vercel's free tier.

</details>

<details>
<summary><b>Do I need a server running 24/7?</b></summary>

No. The bot only runs when Discord sends it a slash command. There is no process to keep online.

</details>

<details>
<summary><b>What can an HTTP-only Discord bot do?</b></summary>

It answers slash commands with messages and embeds. Reading every message in a channel, tracking presence or joining voice need a persistent gateway connection, which this design deliberately avoids.

</details>

<details>
<summary><b>Why don't my new commands show up in Discord?</b></summary>

Commands appear only after registration. Submit your key on the home page or run `npm run register`. Global registration can take a while to reach every server; set `DEV_GUILD_ID` to register to one server instantly while developing.

</details>

<details>
<summary><b>Discord says it can't verify my Interactions Endpoint URL.</b></summary>

Check that `PUBLIC_KEY` matches the Public Key in the Developer Portal, that the deployment is live, and that the URL ends in `/api/discord-bot/interactions`.

</details>

## Contributing

Issues and pull requests are welcome. Before opening a pull request, run:

```bash
npm run lint && npm run typecheck && npm test
```

## License

[MIT](./LICENSE.md) © [Mark Matthew Vergara](https://github.com/mmvergara)

<div align="center">

If this helped you build your Discord bot, consider giving it a ⭐

</div>
