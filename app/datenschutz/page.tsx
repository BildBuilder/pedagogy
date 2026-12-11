import type { Metadata } from "next";
import type { ReactNode } from "react";
import LegalPageLayout from "../components/LegalPageLayout";
import JsonLd from "../components/JsonLd";
import { getLegalPageJsonLd } from "../lib/seo";

const DESCRIPTION =
  "Datenschutzerklärung und Informationen zur Verarbeitung personenbezogener Daten bei Didaktiker – Helene Kleinfeld";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: DESCRIPTION,
  alternates: {
    canonical: "/datenschutz",
    languages: {
      "de-DE": "/datenschutz",
    },
  },
  openGraph: {
    title: "Datenschutzerklärung – Didaktiker",
    description: DESCRIPTION,
    url: "/datenschutz",
  },
};

interface PrivacySection {
  title: string;
  body: ReactNode;
}

const SECTIONS: PrivacySection[] = [
  {
    title: "1. Verantwortliche Stelle",
    body: (
      <div className="space-y-4">
        <p>
          Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser
          Website ist:
        </p>
        <address className="not-italic leading-loose">
          Helene Kleinfeld · Didaktiker
          <br />
          Lindenstrasse 2, Offene Werkstatt
          <br />
          03238 Massen
          <br />
          Deutschland
        </address>
        <p>
          E-Mail:{" "}
          <a
            href="mailto:didaktiker@gmx.de"
            className="text-[#044745] underline underline-offset-4 decoration-[#C9A84C]/50 hover:decoration-[#C9A84C] transition-all duration-200"
          >
            didaktiker@gmx.de
          </a>
        </p>
      </div>
    ),
  },
  {
    title: "2. Aufruf unserer Website",
    body: (
      <div className="space-y-4">
        <p>
          Beim Aufruf unserer Website werden durch den technischen Betrieb der
          Website automatisch Informationen verarbeitet. Dazu können insbesondere
          die IP-Adresse des zugreifenden Endgeräts, Datum und Uhrzeit des
          Zugriffs, Browsertyp und -version, Betriebssystem sowie die aufgerufenen
          Seiten gehören.
        </p>
        <p>
          Die Verarbeitung erfolgt, um die Website technisch bereitzustellen,
          ihre Sicherheit und Stabilität zu gewährleisten und Fehler zu erkennen.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
          Interesse liegt in der sicheren und funktionsfähigen Bereitstellung
          unserer Website.
        </p>
      </div>
    ),
  },
  {
    title: "3. Kontakt per E-Mail",
    body: (
      <div className="space-y-4">
        <p>
          Wenn du uns per E-Mail kontaktierst, werden die von dir mitgeteilten
          personenbezogenen Daten verarbeitet, soweit dies zur Bearbeitung
          deiner Anfrage und zur Kommunikation mit dir erforderlich ist.
        </p>
        <p>
          Je nach Inhalt deiner Anfrage ist Rechtsgrundlage Art. 6 Abs. 1 lit. b
          DSGVO zur Durchführung vorvertraglicher Maßnahmen oder zur
          Vertragserfüllung. In anderen Fällen erfolgt die Verarbeitung auf
          Grundlage unseres berechtigten Interesses an der Bearbeitung von
          Anfragen gemäß Art. 6 Abs. 1 lit. f DSGVO.
        </p>
        <p>
          Die Daten werden gelöscht, sobald deine Anfrage abschließend bearbeitet
          wurde und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
      </div>
    ),
  },
  {
    title: "4. Externe Bilder",
    body: (
      <div className="space-y-4">
        <p>
          Auf unserer Website werden Bilder verwendet, die über den Dienst
          Unsplash eingebunden beziehungsweise bereitgestellt werden. Beim Laden
          solcher Bilder kann eine Verbindung zu Servern von Unsplash und den
          hierfür eingesetzten technischen Dienstleistern hergestellt werden.
          Dabei können insbesondere die IP-Adresse und technische Zugriffsdaten
          verarbeitet werden.
        </p>
        <p>
          Die Einbindung der Bilder erfolgt zur ansprechenden Gestaltung und
          Darstellung unserer Website.
        </p>
      </div>
    ),
  },
  {
    title: "5. Cookies und Analyse-Tools",
    body: (
      <div className="space-y-4">
        <p>
          Unsere Website verwendet nach unserem derzeitigen Kenntnisstand keine
          Analyse- oder Marketing-Tools und keine nicht erforderlichen
          Tracking-Cookies.
        </p>
        <p>
          Sollten künftig weitere Dienste eingesetzt werden, die
          personenbezogene Daten verarbeiten oder eine Einwilligung erfordern,
          wird diese Datenschutzerklärung entsprechend angepasst.
        </p>
      </div>
    ),
  },
  {
    title: "6. Empfänger personenbezogener Daten",
    body: (
      <div className="space-y-4">
        <p>
          Personenbezogene Daten werden nur an Dritte weitergegeben, soweit dies
          für den technischen Betrieb der Website, die Bearbeitung deiner Anfrage
          oder aufgrund gesetzlicher Verpflichtungen erforderlich ist.
        </p>
        <p>
          Eine Weitergabe personenbezogener Daten zu Werbezwecken erfolgt nicht.
        </p>
      </div>
    ),
  },
  {
    title: "7. Deine Rechte",
    body: (
      <div className="space-y-4">
        <p>
          Du hast im Rahmen der gesetzlichen Voraussetzungen folgende Rechte:
        </p>
        <ul className="list-disc pl-5 space-y-2 marker:text-[#C9A84C]">
          <li>
            Recht auf Auskunft über deine personenbezogenen Daten gemäß Art. 15
            DSGVO
          </li>
          <li>
            Recht auf Berichtigung unrichtiger Daten gemäß Art. 16 DSGVO
          </li>
          <li>Recht auf Löschung gemäß Art. 17 DSGVO</li>
          <li>
            Recht auf Einschränkung der Verarbeitung gemäß Art. 18 DSGVO
          </li>
          <li>Recht auf Datenübertragbarkeit gemäß Art. 20 DSGVO</li>
          <li>
            Recht auf Widerspruch gegen bestimmte Verarbeitungen gemäß Art. 21
            DSGVO
          </li>
        </ul>
        <p>
          Wenn die Verarbeitung auf einer Einwilligung beruht, kannst du diese
          jederzeit mit Wirkung für die Zukunft widerrufen.
        </p>
        <p>
          Du hast außerdem das Recht, dich bei einer Datenschutz-Aufsichtsbehörde
          über die Verarbeitung deiner personenbezogenen Daten zu beschweren.
        </p>
      </div>
    ),
  },
  {
    title: "8. Aktualität dieser Datenschutzerklärung",
    body: (
      <div className="space-y-4">
        <p>
          Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich
          die technischen Funktionen unserer Website oder die rechtlichen
          Anforderungen ändern.
        </p>
        <p className="text-[#044745]/50 text-xs tracking-wide pt-2">
          Stand: September 2026
        </p>
      </div>
    ),
  },
];

export default function DatenschutzPage() {
  return (
    <>
      <JsonLd
        data={getLegalPageJsonLd({
          path: "/datenschutz",
          title: "Datenschutzerklärung",
          description: DESCRIPTION,
          dateModified: "2026-09-01",
        })}
      />
      <LegalPageLayout title="Datenschutzerklärung">
      {SECTIONS.map((section) => (
        <section
          key={section.title}
          className="grid md:grid-cols-[220px_1fr] gap-x-16 gap-y-2 py-10 first:pt-0"
        >
          <h2 className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
            {section.title}
          </h2>
          <div className="text-[#044745]/70 text-sm leading-relaxed">
            {section.body}
          </div>
        </section>
      ))}
    </LegalPageLayout>
    </>
  );
}
