import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Didaktiker – Bildung, Pädagogik & Kreatives",
    short_name: "Didaktiker",
    description:
      "Pädagogisches Coaching, praxisnahe Workshops, Konzeptarbeit und Kita-Ausstattung von Helene Kleinfeld.",
    start_url: "/",
    display: "standalone",
    background_color: "#FCF7ED",
    theme_color: "#044745",
    lang: "de",
    icons: [
      {
        src: "/dd_logosvg.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
