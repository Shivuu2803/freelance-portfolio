// Search & AI-answer-engine metadata: shared keywords plus schema.org JSON-LD builders.
// Everything is derived from site.ts / work.ts so it stays in step with the visible content.
import { faqs, services, site, stack } from "./site";
import type { CaseStudy } from "./work";

export const seoTitle = `${site.name} — Freelance Web Developer & Software Engineer in India`;

export const seoDescription =
  "Freelance web developer in India for startups and small businesses in India, the US and worldwide: business websites, booking systems, web apps, and Razorpay, Stripe & WhatsApp integrations. Fixed prices, you own the code.";

export const keywords = [
  "freelance web developer",
  "freelance web developer India",
  "freelance software engineer",
  "hire Next.js developer",
  "React developer for hire",
  "website for small business",
  "clinic booking website",
  "restaurant QR ordering system",
  "gym membership software",
  "Razorpay integration",
  "Stripe integration",
  "WhatsApp API integration",
  "MVP development",
  site.name,
];

const personId = `${site.url}/#person`;
const businessId = `${site.url}/#business`;
const websiteId = `${site.url}/#website`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  url: site.url,
  image: `${site.url}/shivansh.jpg`,
  jobTitle: "Freelance Software Engineer",
  description:
    "Software engineer in fintech who builds websites, web apps and integrations for startups and small businesses as a freelancer.",
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsAbout: [...stack, "Web development", "API integrations", "Payment gateways", "AWS"],
  sameAs: Object.values(site.links),
};

const business = {
  "@type": "ProfessionalService",
  "@id": businessId,
  name: `${site.name} — Freelance Web Development`,
  url: site.url,
  image: `${site.url}/opengraph-image`,
  description: seoDescription,
  founder: { "@id": personId },
  email: site.email,
  telephone: `+${site.whatsapp}`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United States" },
    { "@type": "Place", name: "Worldwide" },
  ],
  availableLanguage: ["English", "Hindi"],
  priceRange: "₹5,000+",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.pitch, serviceType: s.examples.join(", ") },
    })),
  },
  sameAs: Object.values(site.links),
};

/** Home page graph: website, person, business and FAQ. */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": websiteId, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": personId } },
      person,
      business,
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** Case study page: the project as a creative work by me, plus breadcrumbs. */
export function caseStudyJsonLd(cs: CaseStudy) {
  const url = `${site.url}/work/${cs.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: cs.title,
        headline: cs.title,
        description: cs.tagline,
        abstract: cs.problem,
        genre: cs.kind,
        keywords: [cs.service, ...cs.stack].join(", "),
        author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
        isPartOf: { "@type": "WebSite", "@id": websiteId },
        ...(cs.demo ? { workExample: { "@type": "WebApplication", name: `${cs.short} demo`, url: `${site.url}${cs.demo}`, applicationCategory: "BusinessApplication" } } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
          { "@type": "ListItem", position: 3, name: cs.short, item: url },
        ],
      },
    ],
  };
}

/** Renders JSON-LD safely (escapes `<` so content can never close the script tag). */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
