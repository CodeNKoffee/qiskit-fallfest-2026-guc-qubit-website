import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { LangProvider } from "@/lib/i18n";

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-jakarta", display: "swap" });
const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700", "800"], variable: "--font-arabic", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

const description = `${site.longName} at the ${site.university}. Founded in ${site.founded} by students: meet the presidents, and find your own place in the club's history.`;

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.university} quantum computing club`, template: `%s — ${site.name}` },
  description,
  openGraph: { title: `${site.name} — quantum computing at the GUC`, description, type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title: site.name, description },
};

export const viewport: Viewport = { themeColor: "#fbfbfa", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${jakarta.variable} ${mono.variable} ${arabic.variable}`}>
      <body><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
