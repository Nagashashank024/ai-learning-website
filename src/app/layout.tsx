import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "APEX — AI Learning Line",
  description:
    "A premium, AI-powered learning roadmap from computer basics to shipping real AI products. Local-first, with an integrated AI Tutor.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased">
        <MotionProvider>
          <Nav />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
