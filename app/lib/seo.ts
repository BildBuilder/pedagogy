export const SITE_URL = "https://www.didaktiker.info";
export const SITE_NAME = "Didaktiker – Helene Kleinfeld";
export const SITE_TITLE =
  "Didaktiker – Bildung, Pädagogik & Kreatives | Helene Kleinfeld";
export const SITE_DESCRIPTION =
  "Pädagogisches Coaching, praxisnahe Workshops, Konzeptarbeit und Kita-Ausstattung von Helene Kleinfeld in Massen – fundierte Didaktik für nachhaltige Entwicklung.";

export const IDS = {
  website: `${SITE_URL}/#website`,
  organization: `${SITE_URL}/#organization`,
  person: `${SITE_URL}/#helene-kleinfeld`,
  logo: `${SITE_URL}/#logo`,
  heroImage: `${SITE_URL}/#hero-image`,
  approachImage: `${SITE_URL}/#approach-image`,
  learningImage: `${SITE_URL}/#learning-image`,
} as const;

const SHARED_POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Lindenstrasse 2, Offene Werkstatt",
  postalCode: "03238",
  addressLocality: "Massen",
  addressRegion: "Brandenburg",
  addressCountry: "DE",
};

/** Full interconnected Schema.org @graph for the home page. */
export function getHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": IDS.website,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: ["didaktiker.info", "Didaktiker"],
        description: SITE_DESCRIPTION,
        inLanguage: "de-DE",
        publisher: { "@id": IDS.organization },
        copyrightHolder: { "@id": IDS.person },
      },
      {
        "@type": "ImageObject",
        "@id": IDS.logo,
        url: `${SITE_URL}/dd_logosvg.svg`,
        contentUrl: `${SITE_URL}/dd_logosvg.svg`,
        caption: "Didaktiker Logo",
      },
      {
        "@type": "ImageObject",
        "@id": IDS.heroImage,
        url: `${SITE_URL}/hero-image.png`,
        contentUrl: `${SITE_URL}/hero-image.png`,
        width: 1536,
        height: 1024,
        caption: "Schreibtisch mit pädagogischer Fachliteratur",
      },
      {
        "@type": "ImageObject",
        "@id": IDS.approachImage,
        url: `${SITE_URL}/path-of-mastery.png`,
        contentUrl: `${SITE_URL}/path-of-mastery.png`,
        width: 1536,
        height: 1024,
        caption: "Pädagogin bei der Arbeit – Lernen und Lehren",
      },
      {
        "@type": "ImageObject",
        "@id": IDS.learningImage,
        url: `${SITE_URL}/learning.png`,
        contentUrl: `${SITE_URL}/learning.png`,
        width: 1663,
        height: 946,
        caption: "Bildung und Lernatmosphäre",
      },
      {
        "@type": "Person",
        "@id": IDS.person,
        name: "Helene Kleinfeld",
        jobTitle: "Didaktikerin, Pädagogische Beraterin & Coach",
        email: "mailto:didaktiker@gmx.de",
        url: SITE_URL,
        worksFor: { "@id": IDS.organization },
        address: SHARED_POSTAL_ADDRESS,
        knowsLanguage: "de",
        knowsAbout: [
          "Didaktik",
          "Pädagogik",
          "Erwachsenenbildung",
          "Medienwissenschaft",
          "Einzelcoaching für Pädagogen",
          "Workshops für pädagogische Fachkräfte",
          "Konzeptarbeit",
          "Kita- und Raumausstattung",
          "Pädagogik zum Thema Nachhaltigkeit",
          "Partizipation im Alltag",
          "Offene Arbeit",
        ],
      },
      {
        "@type": ["ProfessionalService", "EducationalOrganization"],
        "@id": IDS.organization,
        name: SITE_NAME,
        alternateName: ["Didaktiker", "didaktiker.info"],
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        email: "mailto:didaktiker@gmx.de",
        logo: { "@id": IDS.logo },
        image: [
          { "@id": IDS.heroImage },
          { "@id": IDS.approachImage },
          { "@id": IDS.learningImage },
        ],
        founder: { "@id": IDS.person },
        address: SHARED_POSTAL_ADDRESS,
        areaServed: [
          { "@type": "Country", name: "Deutschland" },
          { "@type": "AdministrativeArea", name: "Brandenburg" },
        ],
        availableLanguage: {
          "@type": "Language",
          name: "Deutsch",
          alternateName: "de",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: "mailto:didaktiker@gmx.de",
          availableLanguage: ["de"],
          areaServed: "DE",
        },
        knowsAbout: [
          "Didaktisches Coaching",
          "Erwachsenenbildung",
          "Medienbildung",
          "Kita-Ausstattung",
          "Konzeptentwicklung",
          "Pädagogische Workshops",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Pädagogische Leistungen & Beratung",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Vertrauensvoller Partner",
                serviceType: "Pädagogisches Coaching",
                description:
                  "Persönliches Coaching und vertrauensvolle Begleitung mit Rat und Tat.",
                provider: { "@id": IDS.organization },
                areaServed: "DE",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Einzelcoaching für Pädagogen",
                serviceType: "Einzelcoaching",
                description:
                  "Stärken erkennen, Ängste abbauen und klare Strategien für den pädagogischen Alltag und die Teamrolle entwickeln.",
                provider: { "@id": IDS.organization },
                areaServed: "DE",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Ideengeber und richtig tolle Workshops",
                serviceType: "Pädagogische Workshops",
                description:
                  "Praxisnahe, individuell zugeschnittene Workshops zu Nachhaltigkeit, Ateliers, Offener Arbeit, Raum- und Nutzungsstrukturen, Partizipation im Alltag und Medien.",
                provider: { "@id": IDS.organization },
                areaServed: "DE",
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Schwerpunkte meiner Workshops",
                  itemListElement: [
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pädagogik zum Thema Nachhaltigkeit" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Projekte für Ateliers" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Offene Arbeit" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Raum- und Nutzungsstrukturen" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Partizipation im Alltag" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Medien" } },
                  ],
                },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Konzeptarbeit",
                serviceType: "Konzeptentwicklung",
                description:
                  "Entwicklung klarer und umsetzbarer pädagogischer und geschäftlicher Konzepte.",
                provider: { "@id": IDS.organization },
                areaServed: "DE",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Leidenschaft fürs Ausstatten",
                serviceType: "Kita- und Raumausstattung",
                description:
                  "Ganzheitliche Begleitung bei der Planung und Gestaltung neuer Räume oder gesamter Kitas.",
                provider: { "@id": IDS.organization },
                areaServed: "DE",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Berufliche Weiterentwicklung",
                serviceType: "Karriere- und Leitungscoaching",
                description:
                  "Maßgeschneidertes Coaching für die berufliche Weiterentwicklung – vom Einstieg in die Leitungstätigkeit bis zur erfahrenen Führung.",
                provider: { "@id": IDS.organization },
                areaServed: "DE",
              },
            },
          ],
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "de-DE",
        isPartOf: { "@id": IDS.website },
        about: { "@id": IDS.organization },
        mainEntity: { "@id": IDS.organization },
        primaryImageOfPage: { "@id": IDS.heroImage },
        breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Startseite",
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Worauf basiert der didaktische Ansatz von Helene Kleinfeld?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Das didaktische Coaching basiert auf bewährten Prinzipien der Erwachsenenbildung kombiniert mit innovativen Lernformaten: strukturiertem Kompetenzaufbau, praxisnaher Anwendung, effizienten Methoden und Transformation durch Storytelling.",
            },
          },
          {
            "@type": "Question",
            name: "Welche Schwerpunkte decken die pädagogischen Workshops ab?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Die praxisnahen Workshops werden individuell zugeschnitten und behandeln unter anderem Pädagogik zum Thema Nachhaltigkeit, Projekte für Ateliers, Offene Arbeit, Raum- und Nutzungsstrukturen, Partizipation im Alltag sowie Medien.",
            },
          },
          {
            "@type": "Question",
            name: "Für wen eignet sich das Einzelcoaching für Pädagogen?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Das Einzelcoaching richtet sich an Pädagoginnen, Pädagogen und Leitungskräfte – ob am Anfang der Leitungstätigkeit oder mit Erfahrung –, um Stärken zu erkennen, Unsicherheiten abzubauen und klare Strategien im Team und Berufsalltag zu entwickeln.",
            },
          },
          {
            "@type": "Question",
            name: "Unterstützt Didaktiker auch bei Kita-Ausstattung und Konzeptarbeit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ja, neben der Entwicklung klarer und umsetzbarer Konzepte begleitet Helene Kleinfeld von Anfang an bei der Planung und Gestaltung einzelner Räume oder gesamter Kitas.",
            },
          },
          {
            "@type": "Question",
            name: "Wie kann ich Didaktiker kontaktieren?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kontakt ist direkt per E-Mail an didaktiker@gmx.de möglich. Der Standort befindet sich in der Lindenstrasse 2, Offene Werkstatt, 03238 Massen.",
            },
          },
        ],
      },
    ],
  };
}

/** Structured data (WebPage + BreadcrumbList) for legal subpages. */
export function getLegalPageJsonLd({
  path,
  title,
  description,
  dateModified,
}: {
  path: string;
  title: string;
  description: string;
  dateModified?: string;
}) {
  const url = `${SITE_URL}${path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: `${title} – Didaktiker`,
        description,
        inLanguage: "de-DE",
        ...(dateModified ? { dateModified } : {}),
        isPartOf: { "@id": IDS.website },
        about: { "@id": IDS.organization },
        breadcrumb: { "@id": `${url}/#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Startseite",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
            item: url,
          },
        ],
      },
    ],
  };
}
