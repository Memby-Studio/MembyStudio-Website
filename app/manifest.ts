import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MEMBY STUDIO",
    short_name: "MEMBY STUDIO",
    description:
      "MEMBY STUDIO se avecina. Un estudio creativo de marketing digital y publicidad. Muy pronto.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a1931",
    theme_color: "#0a1931",
    lang: "es",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
