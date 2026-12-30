export const SITE_URL = "https://aavoraglobal.in";
export const SITE_NAME = "Aavora Global";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-aavora-global.jpg`;
export const BRAND_LOCATION = "Jodhpur, Rajasthan, India";
export const WHATSAPP_TEL = "+91-7300792827";

export const BRAND_SHARE_DESCRIPTION =
  "Aavora Global — Your Global Sourcing Partner from India. Furniture, brass handicrafts, spices, fresh vegetables and agricultural products.";

export const HOME_SEO = {
  path: "/",
  title: "Aavora Global | Indian Exporter of Furniture, Brass, Spices & Vegetables",
  description:
    "Aavora Global is an India-based export and sourcing company supplying furniture, brass handicrafts, statues, spices, fresh vegetables and agricultural products to global buyers.",
  shareDescription: BRAND_SHARE_DESCRIPTION,
  keywords:
    "Indian export company, India export supplier, Indian product exporters, exporters from India, Indian sourcing company, wholesale suppliers from India, international sourcing from India, Indian furniture export, brass exporters from India, Indian spice exporters, fresh vegetable exporters from India",
  breadcrumbs: [{ name: "Home", path: "/" }],
};

export const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/aavora-logo.png`,
  image: DEFAULT_OG_IMAGE,
  description: HOME_SEO.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jodhpur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: WHATSAPP_TEL,
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: ["https://wa.me/917300792827"],
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: BRAND_SHARE_DESCRIPTION,
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/catalogue?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export const LOCAL_BUSINESS_SCHEMA = {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: `${SITE_NAME} — International Export & Sourcing Desk`,
  url: SITE_URL,
  image: DEFAULT_OG_IMAGE,
  telephone: WHATSAPP_TEL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jodhpur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  areaServed: [
    "United Arab Emirates",
    "Saudi Arabia",
    "Qatar",
    "United Kingdom",
    "Germany",
    "France",
    "Netherlands",
    "United States",
    "Canada",
    "Australia",
    "Singapore",
  ],
};

export function buildBreadcrumbSchema(items = []) {
  if (!items || !items.length) return null;
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqSchema(faqs = []) {
  if (!faqs || !faqs.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function buildSeoGraph({ breadcrumbs = [], extraSchemas = [] } = {}) {
  const graph = [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA];
  const crumb = buildBreadcrumbSchema(breadcrumbs);
  if (crumb) graph.push(crumb);
  for (const s of extraSchemas) {
    if (!s) continue;
    if (Array.isArray(s)) graph.push(...s.filter(Boolean));
    else graph.push(s);
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
