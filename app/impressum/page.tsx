import type { Metadata } from "next";
import LegalPageLayout from "../components/LegalPageLayout";
import JsonLd from "../components/JsonLd";
import { getLegalPageJsonLd } from "../lib/seo";

const DESCRIPTION = "Impressum und rechtliche Angaben zu Didaktiker – Helene Kleinfeld";

export const metadata: Metadata = {
  title: "Impressum",
  description: DESCRIPTION,
  alternates: {
    canonical: "/impressum",
    languages: {
      "de-DE": "/impressum",
    },
  },
  openGraph: {
    title: "Impressum – Didaktiker",
    description: DESCRIPTION,
    url: "/impressum",
  },
};

export default function ImpressumPage() {
  return (
    <>
      <JsonLd
        data={getLegalPageJsonLd({
          path: "/impressum",
          title: "Impressum",
          description: DESCRIPTION,
        })}
      />
      <LegalPageLayout title="Impressum">
      {/* Anbieter */}
      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-2 py-10 first:pt-0">
        <p className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
          Anbieter
        </p>
        <p className="text-[#044745]/70 text-sm leading-relaxed">
          didaktiker@gmx.de
        </p>
      </div>

      {/* Kontakt */}
      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-2 py-10">
        <p className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
          Kontakt
        </p>
        <div className="text-[#044745]/70 text-sm leading-relaxed space-y-1">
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
      </div>

      {/* USt-ID */}
      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-2 py-10">
        <p className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
          USt-ID
        </p>
        <p className="text-[#044745]/70 text-sm leading-relaxed">
          Nicht umsatzsteuerpflichtig gem&auml;&szlig; &sect;&nbsp;19 UStG
        </p>
      </div>

      {/* Verantwortlich */}
      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-2 py-10">
        <p className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
          Inhaltlich verantwortlich gem&auml;&szlig; &sect;&nbsp;18 Abs.&nbsp;2 MStV
        </p>
        <address className="not-italic text-[#044745]/70 text-sm leading-loose">
          Helene Kleinfeld<br />
          Didaktiker<br />
          Lindenstrasse 2<br />
          Offene Werkstatt<br />
          03238 Massen
        </address>
      </div>

      {/* Berufsbezeichnung */}
      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-2 py-10">
        <p className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
          Berufsbezeichnung
        </p>
        <p className="text-[#044745]/70 text-sm leading-relaxed">
          Anderer Beruf
        </p>
      </div>

      {/* EU-Streitschlichtung */}
      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-2 py-10">
        <p className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
          EU-Streitschlichtung
        </p>
        <p className="text-[#044745]/70 text-sm leading-relaxed">
          Die Europ&auml;ische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
          <a
            href="https://ec.europa.eu/consumers/odr/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#044745] underline underline-offset-4 decoration-[#C9A84C]/50 hover:decoration-[#C9A84C] transition-all duration-200"
          >
            OS-Plattform
          </a>
          .<br />
          Unsere E-Mail-Adresse finden Sie oben im Impressum.
        </p>
      </div>

      {/* Streitbeilegung */}
      <div className="grid md:grid-cols-[200px_1fr] gap-x-16 gap-y-2 py-10">
        <p className="text-[10px] text-[#044745]/40 tracking-[0.22em] uppercase font-semibold pt-1 shrink-0">
          Verbraucher&shy;streit&shy;beilegung
        </p>
        <p className="text-[#044745]/70 text-sm leading-relaxed">
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>
    </LegalPageLayout>
    </>
  );
}