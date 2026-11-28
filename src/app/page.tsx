import Link from "next/link";
import { config } from "@/bot/config";
import GithubIcon from "@/components/GithubIcon";
import Logo from "@/components/Hero";
import RegisterCommandsForm from "@/components/RegisterCommandsForm";

export default function Home() {
  const inviteUrl = `https://discord.com/api/oauth2/authorize?client_id=${config.applicationId}&permissions=2147483648&scope=bot`;

  return (
    <main className="page">
      <section className="card" aria-labelledby="page-title">
        <div className="card-body">
          <header className="card-header">
            <Logo />
            <h1 id="page-title">Next.js Discord Bot</h1>
            <p className="muted">
              Slash commands served from Next.js route handlers. Deploy it, register your
              commands, then add the bot to a server.
            </p>
          </header>

          <Link
            className="button button-primary button-block"
            href={inviteUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            Add to server
          </Link>

          <div className="section">
            <RegisterCommandsForm />
          </div>
        </div>

        <footer className="card-footer">
          <Link
            className="footer-link"
            href="https://github.com/mmvergara/nextjs-discord-bot-boilerplate"
            target="_blank"
            rel="noreferrer noopener"
          >
            <GithubIcon />
            mmvergara/nextjs-discord-bot-boilerplate
          </Link>
          <Link
            className="footer-link link"
            href="https://mmv-docs.vercel.app/docs/nextjs-discord-bot-template/getting-started"
            target="_blank"
            rel="noreferrer noopener"
          >
            Docs
          </Link>
        </footer>
      </section>
    </main>
  );
}
