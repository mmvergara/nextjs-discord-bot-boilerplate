const features = [
  {
    title: "No Server to Keep Running",
    body: "Discord sends each slash command to a Next.js route handler as an HTTP request, and the bot replies in the response. There is no gateway connection and no process to keep alive.",
  },
  {
    title: "Deploys Free on Vercel",
    body: "It is a regular Next.js app, so it runs on Vercel’s free tier or any host that runs Next.js route handlers.",
  },
  {
    title: "One File per Command",
    body: (
      <>
        Each slash command is a single TypeScript file built with{" "}
        <code translate="no">defineCommand</code>. Add it to the command list and register it.
      </>
    ),
  },
  {
    title: "Verified Requests",
    body: "The bot checks every request against your application’s Ed25519 public key before any command runs, and the bot token never reaches the browser.",
  },
];

const steps = [
  {
    title: "Deploy",
    body: "Clone the repository, copy the application ID, public key and bot token from the Discord Developer Portal into your environment variables, choose a register commands key, and deploy.",
  },
  {
    title: "Set the Interactions Endpoint URL",
    body: (
      <>
        In the Developer Portal, set it to <code translate="no">https://your-domain/api/discord-bot/interactions</code>.
        Discord sends a signed ping to check it before saving.
      </>
    ),
  },
  {
    title: "Register Your Commands",
    body: (
      <>
        Enter your register commands key in the form above, or run <code translate="no">npm run register</code>.
        Discord only shows commands once you register them.
      </>
    ),
  },
  {
    title: "Add the Bot to a Server",
    body: "Use the Add to Server button. Your slash commands are ready to use.",
  },
];

const exampleCommand = `import { SlashCommandBuilder } from "@discordjs/builders";
import { InteractionResponseType } from "discord-api-types/v10";
import { defineCommand } from "@/bot/define-command";

export default defineCommand({
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Checks that the bot is online"),

  execute: () => ({
    type: InteractionResponseType.ChannelMessageWithSource,
    data: { content: "pong!" },
  }),
});`;

const questions = [
  {
    q: "Does it need a server running 24/7?",
    a: "No. The bot only runs when Discord sends it a slash command, so a serverless host is enough and there is nothing to keep online.",
  },
  {
    q: "What can it handle?",
    a: "Slash commands. Reading every message in a channel or joining voice needs a persistent gateway connection, which this HTTP-only design deliberately avoids.",
  },
  {
    q: "How fast does a command have to reply?",
    a: "Discord expects a reply within 3\u00a0seconds, so keep each command’s work short.",
  },
  {
    q: "Is it free to use?",
    a: "Yes. The code is MIT licensed, and it runs within Vercel’s free tier.",
  },
];

export default function AboutSections() {
  return (
    <div className="about">
      <section className="about-section" aria-labelledby="features-title">
        <div className="section-head">
          <h2 id="features-title">Build a Discord Bot with Next.js</h2>
          <p className="lead">
            This boilerplate turns a Next.js app into a Discord bot that answers slash commands
            over HTTP. You write commands in TypeScript; it handles signature verification,
            dispatch and command registration.
          </p>
        </div>
        <ul className="feature-grid">
          {features.map((f) => (
            <li key={f.title} className="feature">
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-section" aria-labelledby="steps-title">
        <div className="section-head">
          <h2 id="steps-title">How It Works</h2>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section" aria-labelledby="command-title">
        <div className="section-head">
          <h2 id="command-title">Add a Slash Command</h2>
          <p>
            Create a file in <code translate="no">src/bot/commands/</code>, add it to the list in{" "}
            <code translate="no">src/bot/commands/index.ts</code>, then register your commands again.
          </p>
        </div>
        <pre className="code-block" translate="no">
          <code>{exampleCommand}</code>
        </pre>
      </section>

      <section className="about-section" aria-labelledby="questions-title">
        <div className="section-head">
          <h2 id="questions-title">Questions</h2>
        </div>
        <dl className="questions">
          {questions.map(({ q, a }) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
