import type { Metadata } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EasterEggAndConsole } from "@/components/EasterEggAndConsole";
import { profile } from "@/content/profile";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.shortName} — ${profile.role}`,
    template: `%s · ${profile.shortName}`,
  },
  description: profile.headline,
  openGraph: {
    title: `${profile.shortName} — ${profile.role}`,
    description: profile.headline,
    type: "website",
    locale: "en_US",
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
      className={`${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-5 sm:px-8">
            {children}
          </main>
          <Footer />
          <EasterEggAndConsole />
        </ThemeProvider>
      </body>
    </html>
  );
}
