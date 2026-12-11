import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Cormorant_Garamond, Caveat } from "next/font/google";
import "./globals.css";
import ClientProviders from "./components/ClientProviders";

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

const SITE_URL = "https://www.didaktiker.info";
const SITE_TITLE = "Didaktiker – Bildung, Pädagogik & Kreatives | Helene Kleinfeld";
const SITE_DESCRIPTION =
  "Pädagogisches Coaching, praxisnahe Workshops, Konzeptarbeit und Kita-Ausstattung von Helene Kleinfeld – fundierte Didaktik für nachhaltige Entwicklung.";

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
  keywords: [
    "Didaktik",
    "Pädagogik",
    "Coaching für Pädagogen",
    "Workshops Pädagogik",
    "Kita-Ausstattung",
    "Konzeptarbeit",
    "Medienwissenschaft",
    "Erwachsenenbildung",
    "Helene Kleinfeld",
    "Offene Werkstatt",
    "Massen",
  ],
  authors: [{ name: "Helene Kleinfeld", url: SITE_URL }],
  creator: "Helene Kleinfeld",
  publisher: "Didaktiker – Helene Kleinfeld",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: SITE_URL,
    siteName: "Didaktiker – Helene Kleinfeld",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/hero-image.png",
        width: 1536,
        height: 1024,
        alt: "Didaktiker – Bildung, Pädagogik & Kreatives von Helene Kleinfeld",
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
