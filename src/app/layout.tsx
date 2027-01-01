
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

import { ScrollProgress } from "@/components/layout/scroll-progress";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { BackToTop } from "@/components/ui/back-to-top";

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
  title: {
    default: "Md. Mahfuz Hossain | Portfolio",
    template: "%s | Md. Mahfuz Hossain",
  },
  description:
    "Personal portfolio of Md. Mahfuz Hossain, showcasing software engineering, artificial intelligence research, projects, and professional experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        id="top"
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only z-[70] rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
          
        <Navbar />

        {children}

        <Footer />

        <BackToTop />
      </ThemeProvider>

      </body>
    </html>
  );
}
