import type { Metadata } from "next";
import Hero from "./Hero";
import { organizationJsonLd, websiteJsonLd, webPageJsonLd } from "./seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const DESCRIPTION =
  "MEMBY STUDIO se avecina. Un estudio creativo de marketing digital y publicidad que combina creatividad, tecnologia y estrategia para ayudar a las marcas a crecer.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MEMBY STUDIO | Muy pronto",
    template: "%s | MEMBY STUDIO",
  },
  description: DESCRIPTION + " Muy pronto.",
  applicationName: "MEMBY STUDIO",
  keywords: [
    "MEMBY STUDIO",
    "marketing digital",
    "publicidad",
    "agencia de marketing",
    "estudio creativo",
    "diseno",
    "estrategia",
    "crecimiento",
    "emprendedores",
    "pymes",
    "coming soon",
    "muy pronto",
  ],
  authors: [{ name: "MEMBY STUDIO" }],
  creator: "MEMBY STUDIO",
  publisher: "MEMBY STUDIO",
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    siteName: "MEMBY STUDIO",
    title: "MEMBY STUDIO | Muy pronto",
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "es_AR",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "MEMBY STUDIO - Muy pronto" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MEMBY STUDIO | Muy pronto",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  category: "technology",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <Hero />
    </>
  );
}
