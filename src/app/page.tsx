import Link from "next/link";
import GithubIcon from "@/components/GithubIcon";
import Logo from "@/components/Hero";
import RegisterCommandsForm from "@/components/RegisterCommandsForm";
import AboutSections from "@/components/AboutSections";
import { site } from "@/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: site.name,
    description: site.description,
    codeRepository: site.repositoryUrl,
    programmingLanguage: "TypeScript",
    runtimePlatform: "Node.js",
    license: "https://opensource.org/licenses/MIT",
    author: { "@type": "Person", ...site.author },
  };
  const applicationId = process.env.NEXT_PUBLIC_APPLICATION_ID;
  const inviteUrl = `https://discord.com/api/oauth2/authorize?client_id=${applicationId}&permissions=2147483648&scope=bot`;

  return (
    <main className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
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

          {applicationId ? (
            <Link
              className="button button-primary button-block"
              href={inviteUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              Add to Server
            </Link>
          ) : (
            <button className="button button-primary button-block" disabled>
              Set <code translate="no">NEXT_PUBLIC_APPLICATION_ID</code> to Add the Bot
            </button>
          )}

          <div className="section">
            <RegisterCommandsForm />
          </div>
        </div>

        <footer className="card-footer">
          <Link
            className="footer-link"
            href={site.repositoryUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            <GithubIcon />
            <span translate="no">mmvergara/nextjs-discord-bot-boilerplate</span>
          </Link>
        </footer>
      </section>

      <AboutSections />
    </main>
  );
}
