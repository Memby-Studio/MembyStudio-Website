import { createYoga, createSchema } from "graphql-yoga";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const typeDefs = /* GraphQL */ `
  type Colors {
    oxfordBlue: String!
    robinEggBlue: String!
    electricLime: String!
    copper: String!
    paynesGray: String!
    white: String!
    offWhite: String!
  }

  type Brand {
    name: String!
    legalName: String!
    description: String!
    tagline: String!
    personality: [String!]!
    knowsAbout: [String!]!
    audience: [String!]!
    logo: String!
    colors: Colors!
    fonts: [String!]!
  }

  type Site {
    title: String!
    description: String!
    url: String!
    status: String!
    headline: String!
    concept: String!
    locale: String!
    inLanguage: String!
  }

  type SocialLink {
    network: String!
    name: String!
    url: String!
  }

  type Query {
    brand: Brand!
    site: Site!
    social: [SocialLink!]!
    colors: Colors!
    fonts: [String!]!
  }
`;

const colors = {
  oxfordBlue: "#0A1931",
  robinEggBlue: "#00C4CC",
  electricLime: "#B2FF13",
  copper: "#A97142",
  paynesGray: "#4A5568",
  white: "#FFFFFF",
  offWhite: "#F5F6F8",
};

const fonts = ["Montserrat", "Anton", "Inter"];

const resolvers = {
  Query: {
    brand: () => ({
      name: "MEMBY STUDIO",
      legalName: "MEMBY STUDIO",
      description:
        "MEMBY STUDIO es un estudio creativo de marketing digital y publicidad que combina creatividad, tecnología y estrategia para ayudar a las marcas a crecer.",
      tagline: "Diseño. Estrategia. Crecimiento.",
      personality: ["Tech", "Futurista", "Innovadora", "Minimalista", "Premium"],
      knowsAbout: [
        "Marketing digital",
        "Publicidad",
        "Diseño",
        "Estrategia",
        "Creatividad",
        "Tecnología",
        "Crecimiento",
      ],
      audience: ["Emprendedores", "Pymes", "Marcas B2B"],
      logo: `${SITE_URL}/icon.png`,
      colors,
      fonts,
    }),
    site: () => ({
      title: "MEMBY STUDIO | Muy pronto",
      description:
        "MEMBY STUDIO se avecina. Un estudio creativo de marketing digital y publicidad que combina creatividad, tecnología y estrategia para ayudar a las marcas a crecer.",
      url: SITE_URL,
      status: "coming_soon",
      headline: "Muy pronto",
      concept: "El futuro de tus ideas comienza acá",
      locale: "es_AR",
      inLanguage: "es",
    }),
    social: () => [
      { network: "Instagram", name: "Instagram", url: "" },
      { network: "Facebook", name: "Facebook", url: "" },
      { network: "LinkedIn", name: "LinkedIn", url: "" },
      { network: "TikTok", name: "TikTok", url: "" },
      { network: "WhatsApp", name: "WhatsApp", url: "" },
      { network: "Google Business", name: "Google Business", url: "" },
      { network: "Trustpilot", name: "Trustpilot", url: "" },
    ],
    colors: () => colors,
    fonts: () => fonts,
  },
};

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: "/api/graphql",
  fetchAPI: { Request, Response },
});

const { handleRequest } = yoga;

async function handler(request: Request) {
  return handleRequest(request, {});
}

export { handler as GET, handler as POST, handler as OPTIONS };
