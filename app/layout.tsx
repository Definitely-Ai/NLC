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
  "@id": "https://www.nlcbonita.com/#church",
  name: "New Life Church of Bonita Springs",
  url: "https://www.nlcbonita.com",
  description:
    "New Life Church exists to make disciples of Jesus Christ in Bonita and beyond.",
  alternateName: ["New Life Church Bonita", "NLC Bonita Springs", "NLC Bonita"],
  slogan: "We Love Bonita",
  logo: "https://www.nlcbonita.com/icons/app/icon-512.png",
  image: "https://www.nlcbonita.com/opengraph-image",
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
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=3971+Via+Del+Rey,+Bonita+Springs,+FL+34134",
  areaServed: [
    { "@type": "City", name: "Bonita Springs" },
    { "@type": "City", name: "Estero" },
    { "@type": "City", name: "Naples" },
    { "@type": "City", name: "Fort Myers" },
  ],
  knowsLanguage: ["en-US", "es-US"],
  // The weekly rhythm, so search and answer engines can quote service times
  // without having to parse the page copy.
  event: [
    {
      "@type": "Event",
      name: "Life Groups",
      description:
        "Life Groups for every age meet before Sunday worship, from 9:45 to 10:30 AM.",
      eventSchedule: {
        "@type": "Schedule",
        byDay: "https://schema.org/Sunday",
        startTime: "09:45",
        endTime: "10:30",
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
      },
      location: { "@id": "https://www.nlcbonita.com/#church" },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      isAccessibleForFree: true,
    },
    {
      "@type": "Event",
      name: "Sunday Worship",
      description:
        "Sunday worship service at New Life Church, 11:00 AM, following Life Groups.",
      eventSchedule: {
        "@type": "Schedule",
        byDay: "https://schema.org/Sunday",
        startTime: "11:00",
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
      },
      location: { "@id": "https://www.nlcbonita.com/#church" },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      isAccessibleForFree: true,
    },
    {
      "@type": "Event",
      name: "Wednesday Night at New Life",
      description:
        "A family-friendly dinner in the gym from 6:00 to 6:30 PM, then Life Groups for adults at 6:00 PM, Student Life for 6th–12th grade at 6:00 PM, and Kidz Klub for K–5th grade from 6:00 to 8:00 PM. The church runs a bus for K–12 students across Bonita — call (239) 992-2952 for pickup.",
      eventSchedule: {
        "@type": "Schedule",
        byDay: "https://schema.org/Wednesday",
        startTime: "18:00",
        endTime: "20:00",
        repeatFrequency: "P1W",
        scheduleTimezone: "America/New_York",
      },
      location: { "@id": "https://www.nlcbonita.com/#church" },
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      isAccessibleForFree: true,
    },
  ],
  sameAs: [
    "https://www.facebook.com/nlcbonita",
    "https://www.instagram.com/nlcbonita",
    "https://www.youtube.com/@NLCBonita",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nlcbonita.com"),
  title: {
    default: "New Life Church | Bonita Springs, FL",
    template: "%s | New Life Church Bonita Springs",
  },
  description:
    "We Love Bonita. New Life Church exists to make disciples of Jesus Christ in Bonita and beyond. Join us Sundays — Life Groups at 9:45 AM, Worship at 11:00 AM. 3971 Via Del Rey, Bonita Springs, FL.",
  // Google Search Console. The HTML file in /public verifies the property too;
  // keeping both means one can be lost without dropping verification.
  verification: {
    google: "google9a82afcd12e042b7.html",
  },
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
