import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://danila-barkar-ai-automation.vercel.app"),
  title: "Danila Barkar - Automation & Integration Developer",
  description:
    "Automation & Integration Developer building workflow automation, API integrations, Telegram bots, AI-assisted workflows and internal tools.",
  keywords: [
    "Automation integration developer",
    "API integrations",
    "workflow automation",
    "n8n automation",
    "Telegram bots",
    "AI-assisted workflows",
    "internal tools",
    "Supabase automation",
    "backend integrations",
    "technical portfolio",
    "remote contract developer",
    "Danila Barkar",
  ],
  authors: [{ name: "Danila Barkar" }],
  creator: "Danila Barkar",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Danila Barkar - Automation & Integration Developer",
    description:
      "Automation & Integration Developer building workflow automation, API integrations, Telegram bots, AI-assisted workflows and internal tools.",
    type: "website",
    siteName: "Danila Barkar",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danila Barkar - Automation & Integration Developer",
    description:
      "Automation & Integration Developer building workflow automation, API integrations, Telegram bots, AI-assisted workflows and internal tools.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
