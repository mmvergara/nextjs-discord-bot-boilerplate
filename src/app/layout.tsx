import "@/styles/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nextjs Discord Bot Boilerplate | Build Discord Bots with Nextjs",
  description: "Nextjs Discord bot | Create discord bots using nextjs",
  keywords: [
    "nextjs",
    "discord",
    "bot",
    "boilerplate",
    "react",
    "typescript",
    "discord bot development",
    "nextjs discord bot",
    "discord bot framework",
  ],
  authors: [
    {
      name: "Mark Matthew Vergara",
      url: "https://github.com/mmvergara",
    },
  ],
  creator: "Mark Matthew Vergara",
  publisher: "https://github.com/mmvergara",
  openGraph: {
    title: "Nextjs Discord Bot Boilerplate | Build Discord Bots with Nextjs",
    description: "Nextjs Discord bot | Create discord bots using nextjs",
    url: "https://github.com/mmvergara/nextjs-discord-bot-boilerplate",
    type: "website",
  },
  icons: "/favicon.ico",
  verification: {
    google: "9L9yVl1B38S_ABkJE_s2iQbhCLNYOgPMi_C8kKrWFAg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>{children}</body>
    </html>
  );
}
