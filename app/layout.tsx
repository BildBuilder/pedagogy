import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Cormorant_Garamond, Caveat } from "next/font/google";
import "./globals.css";
import ClientProviders from "./components/ClientProviders";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "./lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#044745",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s – Didaktiker",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Didaktiker",
  category: "Education",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Didaktik",
    "Pädagogik",
    "Coaching für Pädagogen",
    "Einzelcoaching Pädagogik",
    "Workshops Pädagogik",
    "Kita-Ausstattung",
    "Konzeptarbeit",
    "Medienwissenschaft",
    "Erwachsenenbildung",
    "Nachhaltigkeit Pädagogik",
    "Partizipation im Alltag",
    "Offene Arbeit",
    "Helene Kleinfeld",
    "Offene Werkstatt",
    "Massen",
    "Brandenburg",
  ],
  authors: [{ name: "Helene Kleinfeld", url: SITE_URL }],
  creator: "Helene Kleinfeld",
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
    languages: {
      "de-DE": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/hero-image.png",
        width: 1536,
        height: 1024,
        alt: "Didaktiker – Bildung, Pädagogik & Kreatives von Helene Kleinfeld",
      },
      {
        url: "/path-of-mastery.png",
        width: 1536,
        height: 1024,
        alt: "Pädagogin bei der Arbeit – Lernen und Lehren",
      },
      {
        url: "/learning.png",
        width: 1663,
        height: 946,
        alt: "Bildung und Lernatmosphäre",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/hero-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  other: {
    language: "de",
  },
  icons: {
    icon: "/dd_logosvg.svg",
    shortcut: "/dd_logosvg.svg",
    apple: "/dd_logosvg.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" translate="yes" className={`${geistSans.variable} ${cormorant.variable} ${caveat.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
