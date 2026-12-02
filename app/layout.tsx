import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import server from "./data/server.json";
import settings from "./data/settings.json";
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
  title: settings.site.tabTitle.trim() || `${settings.site.name.trim() || "RF Ragnarok"} | Rising Force Online`,
  description: server.content.metaDescription,
  icons: {
    icon: "/Images/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
