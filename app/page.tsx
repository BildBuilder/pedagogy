import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SectionTransition from "./components/SectionTransition";
import ImageBreak from "./components/ImageBreak";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.didaktiker.info/#website",
      url: "https://www.didaktiker.info",
      name: "Didaktiker – Helene Kleinfeld",
      inLanguage: "de",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.didaktiker.info/#business",
      name: "Didaktiker – Helene Kleinfeld",
      url: "https://www.didaktiker.info",
      image: "https://www.didaktiker.info/hero-image.png",
      logo: "https://www.didaktiker.info/dd_logosvg.svg",
      email: "mailto:didaktiker@gmx.de",
      description:
        "Pädagogisches Coaching, praxisnahe Workshops, Konzeptarbeit und Kita-Ausstattung von Helene Kleinfeld – fundierte Didaktik für nachhaltige Entwicklung.",
      founder: {
        "@type": "Person",
        name: "Helene Kleinfeld",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Lindenstrasse 2, Offene Werkstatt",
        postalCode: "03238",
        addressLocality: "Massen",
        addressCountry: "DE",
      },
      areaServed: "DE",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Leistungen",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vertrauensvoller Partner" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Einzelcoaching für Pädagogen" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ideengeber und praxisnahe Workshops" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Konzeptarbeit" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kita- und Raumausstattung" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Berufliche Weiterentwicklung" } },
        ],
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SectionTransition>
          <Approach />
        </SectionTransition>
        <SectionTransition>
          <ImageBreak />
        </SectionTransition>
        <SectionTransition>
          <Services />
        </SectionTransition>
        <Stats />
        <SectionTransition>
          <Contact />
        </SectionTransition>
      </main>
      <Footer />
    </>
  );
}
