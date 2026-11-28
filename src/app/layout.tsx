import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Noto_Sans, Poppins } from "next/font/google";
import { site, siteUrl } from "@/site";

const body = Noto_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Poppins({ subsets: ["latin"], weight: ["700"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: site.title,
  description: site.description,
  applicationName: site.name,
  keywords: [
    "next.js discord bot",
    "discord bot boilerplate",
    "serverless discord bot",
    "discord slash commands",
    "discord bot vercel",
    "discord interactions endpoint",
    "typescript discord bot",
  ],
  authors: [site.author],
  creator: site.author.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  icons: "/favicon.ico",
  verification: {
    google: "9L9yVl1B38S_ABkJE_s2iQbhCLNYOgPMi_C8kKrWFAg",
  },
};

export const viewport: Viewport = {
  themeColor: "#1e1f22",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
