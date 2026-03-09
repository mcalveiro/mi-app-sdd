import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelemetryToggle from "./components/TelemetryToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "mi-app-sdd",
  description: "Spec-Driven Development with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="border-b border-black/5 bg-white/50 py-3 px-6 backdrop-blur-md dark:border-white/5 dark:bg-black/50">
          <div className="mx-auto flex max-w-7xl items-center justify-end">
            <TelemetryToggle />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
