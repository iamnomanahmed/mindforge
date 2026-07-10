import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "MindForge — Practice the skills behind better decisions",
  description:
    "MindForge is a cognitive skills training platform for planning, focus, self-control, and decision-making — practiced through short daily challenges with an AI mentor.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-forge-900 font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
