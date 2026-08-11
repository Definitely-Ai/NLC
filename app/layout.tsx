import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nlc-rust.vercel.app"),
  title: {
    default: "New Life Church | Bonita Springs, FL",
    template: "%s | New Life Church Bonita Springs",
  },
  description:
    "We Love Bonita. New Life Church exists to make disciples of Jesus Christ in Bonita and beyond. Join us Sundays — Worship at 10:00 AM, Life Groups at 11:15 AM. 3971 Via Del Rey, Bonita Springs, FL.",
  openGraph: {
    title: "New Life Church | Bonita Springs, FL",
    description:
      "We Love Bonita. Join us Sundays — Worship at 10:00 AM, Life Groups at 11:15 AM.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${inter.variable} antialiased`}>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
