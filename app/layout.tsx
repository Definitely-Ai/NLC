import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Fraunces used to set the headings, but its wonky, soft-cornered letterforms
// read as a wobble at display sizes. Playfair Display keeps the warm, classic
// serif voice with an even baseline and straight stems.
const playfair = Playfair_Display({
  variable: "--font-display-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const churchJsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  "@id": "https://nlc-rust.vercel.app/#church",
  name: "New Life Church of Bonita Springs",
  url: "https://nlc-rust.vercel.app",
  description:
    "New Life Church exists to make disciples of Jesus Christ in Bonita and beyond.",
  logo: "https://nlc-rust.vercel.app/icon.svg",
  image: "https://nlc-rust.vercel.app/opengraph-image",
  telephone: "+1-239-992-2952",
  email: "communications@nlcbonita.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3971 Via Del Rey",
    addressLocality: "Bonita Springs",
    addressRegion: "FL",
    postalCode: "34134",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "16:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/nlcbonita",
    "https://www.instagram.com/nlcbonita",
    "https://www.youtube.com/@NLCBonita",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nlc-rust.vercel.app"),
  title: {
    default: "New Life Church | Bonita Springs, FL",
    template: "%s | New Life Church Bonita Springs",
  },
  description:
    "We Love Bonita. New Life Church exists to make disciples of Jesus Christ in Bonita and beyond. Join us Sundays — Life Groups at 9:45 AM, Worship at 11:00 AM. 3971 Via Del Rey, Bonita Springs, FL.",
  openGraph: {
    title: "New Life Church | Bonita Springs, FL",
    description:
      "We Love Bonita. Join us Sundays — Life Groups at 9:45 AM, Worship at 11:00 AM.",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#093D47",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(churchJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
