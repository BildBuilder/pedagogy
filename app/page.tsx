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
import JsonLd from "./components/JsonLd";
import { getHomeJsonLd } from "./lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "de-DE": "/",
    },
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={getHomeJsonLd()} />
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
