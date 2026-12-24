import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteHeader } from "@/components/shell/site-header";
import { portfolio } from "@/data/portfolio";
import "@/styles/globals.css";

const display = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });
const body = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: portfolio.identity.name,
  description: portfolio.identity.bio,
  icons: { icon: "data:," },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-accent="default"
      className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <AppProviders>
          <SiteHeader />
          <div className="lg:pl-10">{children}</div>
        </AppProviders>
      </body>
    </html>
  );
}
