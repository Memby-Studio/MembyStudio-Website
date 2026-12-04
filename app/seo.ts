// Structured data (schema.org) for SEO + AEO + GEO
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MEMBY STUDIO",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/og.png`,
  description:
    "MEMBY STUDIO es un estudio creativo de marketing digital y publicidad que combina creatividad, tecnología y estrategia para ayudar a las marcas a crecer.",
  slogan: "Diseño. Estrategia. Crecimiento.",
  knowsAbout: [
    "Marketing digital",
    "Publicidad",
    "Diseño",
    "Estrategia",
    "Creatividad",
    "Tecnología",
    "Crecimiento",
  ],
  audience: {
    "@type": "Audience",
    audienceType: "Emprendedores, pymes y marcas B2B",
  },
  // sameAs: [] // TODO: agregar URLs reales de redes cuando estén disponibles
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MEMBY STUDIO",
  url: SITE_URL,
  description:
    "MEMBY STUDIO se avecina. Un estudio creativo de marketing digital y publicidad. Muy pronto.",
  inLanguage: "es",
  publisher: { "@type": "Organization", name: "MEMBY STUDIO" },
};

export const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "MEMBY STUDIO | Muy pronto",
  url: SITE_URL,
  description:
    "MEMBY STUDIO se avecina. Un estudio creativo de marketing digital y publicidad que combina creatividad, tecnología y estrategia para ayudar a las marcas a crecer.",
  inLanguage: "es",
  isPartOf: { "@type": "WebSite", name: "MEMBY STUDIO", url: SITE_URL },
};
