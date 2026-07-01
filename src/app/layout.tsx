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
  title: "Danila Barkar - AI Automation Developer",
  description:
    "I build AI automation systems, n8n workflows, Telegram bots and custom tools for agencies and small businesses.",
  keywords: [
    "AI automation developer",
    "n8n automation",
    "Telegram bots",
    "workflow automation",
    "AI assistants",
    "Supabase automation",
    "business automation",
    "agencies automation",
    "small business automation",
    "Danila Barkar",
  ],
  authors: [{ name: "Danila Barkar" }],
  creator: "Danila Barkar",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Danila Barkar - AI Automation Developer",
    description:
      "I build AI automation systems, n8n workflows, Telegram bots and custom tools for agencies and small businesses.",
    type: "website",
    siteName: "Danila Barkar",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danila Barkar - AI Automation Developer",
    description:
      "I build AI automation systems, n8n workflows, Telegram bots and custom tools for agencies and small businesses.",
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
