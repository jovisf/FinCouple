import type { Metadata } from "next";
import { Nunito, Inter } from "next/font/google";
import "./globals.css";
import PWARegistration from "./components/PWARegistration";

const nunito = Nunito({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinCouple - Couples Gamified Budgeting",
  description: "Turn couple financial discipline into a shared, gamified, and living experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <PWARegistration />
        {children}
      </body>
    </html>
  );
}

