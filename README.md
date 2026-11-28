# NextJS Discord Bot

[**`🤖 Invite this Bot to your server`**](https://mmv-nextjs-discord-bot-boilerplate.vercel.app/) <br/>
[**`📚 Documentation`**](https://mmv-docs.vercel.app/docs/nextjs-discord-bot-template/getting-started)

<p align="center"><img src="/public/logo-new.svg" width="300"></p>

Yes, free fully functional rest-api discord bot 🤖 can be made using nextjs 🤯 🚀

I have done all of the abstraction for you, so you can focus on building your bot 🛠️

- ✅ Easy Command Building
- ✅ Easy Command Registration
- ✅ Easy Deployment

# Getting Started

### 1. Installation

Requires Node.js 20.9 or later.

- Clone Repository
- Run `npm install`
- Copy `.env.example` to `.env.local` and fill out the environment variables
  - you can get these on your [**Discord > Developer > Application**](https://discord.com/developers/applications)

```env
NEXT_PUBLIC_APPLICATION_ID=
PUBLIC_KEY=
BOT_TOKEN=


# Custom secret key to register your commands
REGISTER_COMMANDS_KEY=

# Optional: register commands to one server only (instant updates while developing)
DEV_GUILD_ID=
```

### 2. Adding your own Slash Commands

1. Copy `src/bot/commands/example.ts` to a new file in the same folder and change its name, description and reply.
2. Add it to the list in `src/bot/commands/index.ts`.
3. Register your commands (step 5).

```ts
import { SlashCommandBuilder } from "@discordjs/builders";
import { InteractionResponseType } from "discord-api-types/v10";
import { defineCommand } from "@/bot/define-command";

export default defineCommand({
  data: new SlashCommandBuilder().setName("ping").setDescription("pong's you back!"),
  execute: () => ({
    type: InteractionResponseType.ChannelMessageWithSource,
    data: { content: "pong!" },
  }),
});
```

> Discord expects a reply within **3 seconds**, so keep `execute` fast.

- [In-Depth - Documentation](https://mmv-docs.vercel.app/docs/nextjs-discord-bot-boilerplate/adding-slash-commands)

### 3. Deploy

- Since this is a nextjs project, you can deploy it to [Vercel](https://vercel.com) for free. Add the environment variables in the project settings.
- AWS Amplify also works: `amplify.yml` is included.

### 4. Add Interaction Endpoint

After deploying you will have your url

- goto https://discord.com/developers/applications
- then scroll to into "INTERACTIONS ENDPOINT URL"
  ![Add Intercation Endpoint URL](https://github.com/mmvergara/nextjs-discord-bot-boilerplate/assets/104471209/8e83108c-058c-41a6-afd6-924d18baef2f)

- Example
  > https://mmv-nextjs-discord-bot-boilerplate.vercel.app/api/discord-bot/interactions

### 5. Register Commands

Discord only shows commands after you register them. Do this again whenever you add, rename or remove a command. Either:

- open your deployment website, then fill and submit the `REGISTER_COMMANDS_KEY` you set earlier, or
- run `npm run register` locally (reads `.env` and `.env.local` like Next.js does). Set `DEV_GUILD_ID` to register to a single server, where changes appear instantly; global registration can take a while to show up everywhere.

_Alternative way of registering command in
[Discord Documentation](https://discord.com/developers/docs/interactions/application-commands#endpoints)_

### 6. Invite your discord bot

- Open your deployment website and click "Invite Discord Bot" then your done!
  - the link has the necessary required permissions to run the bot

# Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run register` | Register commands with Discord |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with TypeScript |
| `npm test` | Run the tests with Vitest |
| `npm run build` | Production build |
