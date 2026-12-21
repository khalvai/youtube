import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Logo } from "@/components/Logo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  // Makes share-preview images and canonical links absolute.
  metadataBase: new URL("https://youtube.khalvai.com"),
  title: { default: "My Picks", template: "%s · My Picks" },
  description: "Videos I'm watching, learning from, and living through.",
};

export const viewport: Viewport = {
  themeColor: "#110f0e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-foreground">
        <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
          <div className="flex justify-end px-4 py-3">
            <a
              href="https://khalvai.com"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              khalvai.com ↗
            </a>
          </div>
        </header>
        <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
