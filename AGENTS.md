<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


# Project: Next.js Discord bot boilerplate

An HTTP-only Discord bot. Discord delivers every Interaction to one route handler; the bot replies in the HTTP response. There is no gateway connection. Vocabulary lives in `GLOSSARY.md`, decisions in `docs/adr/`.

## Layout

- `src/app/api/discord-bot/interactions/route.ts`: the Interaction Endpoint. Verifies the signature, then calls `handleInteraction`.
- `src/app/api/discord-bot/register-commands/route.ts`: Registration from the home page form (`Authorization: Bearer <REGISTER_COMMANDS_KEY>`).
- `src/bot/commands/`: one file per Command, plus `index.ts`, the registry.
- `src/bot/handle-interaction.ts`: dispatch (ping, slash commands, unknown and unsupported interactions).
- `src/bot/config.ts`: environment variables. It is `server-only`; never import it from a client component.
- `scripts/register-commands.ts`: `npm run register` (set `DEV_GUILD_ID` to register to one server instantly).

## Adding a Command

1. Copy `src/bot/commands/example.ts` and change the name and description.
2. Add it to the array in `src/bot/commands/index.ts`. Commands are **not** discovered from disk (see ADR 0001).
3. Run Registration so Discord shows it.

## Rules

- Discord requires a reply within 3 seconds. Keep `execute` fast; deferred replies are not implemented.
- Return `InteractionResponseType` / `MessageFlags` enums from `discord-api-types/v10`, not numeric literals.
- The public route paths and the env var names are relied on by existing deployments. Do not rename them.

## Checks

`npm run lint`, `npm run typecheck`, `npm test`, `npm run build` (the build prerenders the home page, so `NEXT_PUBLIC_APPLICATION_ID` must be set; a placeholder is fine).
