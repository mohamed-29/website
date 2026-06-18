import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { LangProvider } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohamed Hassan — Code & AI Courses for Kids (12–18)",
    template: "%s · Mohamed Hassan",
  },
  description:
    "Live, interactive online courses where kids aged 12–18 learn to build real AI, full-stack websites, and robots — taught by a working production AI engineer. Project-based, AI-assisted, certificate included.",
  keywords: [
    "coding for kids", "AI for kids", "robotics for kids", "Python for kids",
    "كورس برمجة للأطفال", "كورس ذكاء اصطناعي للأطفال", "روبوتات للأطفال", "تعليم برمجة أونلاين",
    "Mohamed Hassan", "محمد حسن",
  ],
  authors: [{ name: "Mohamed Hassan" }],
  openGraph: {
    type: "website",
    title: "Mohamed Hassan — Code & AI Courses for Kids",
    description:
      "Kids 12–18 build real AI, websites, and robots in live online classes — taught by a working AI engineer.",
    siteName: "Mohamed Hassan",
    locale: "en_US",
    alternateLocale: "ar_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Hassan — Code & AI Courses for Kids",
    description: "Kids 12–18 build real AI, websites, and robots in live online classes.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#070a14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} ${arabic.variable} antialiased`}
      >
        <LangProvider>{children}</LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
