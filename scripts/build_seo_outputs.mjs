import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  BRAND_SHARE_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  HOME_SEO,
  LOCAL_BUSINESS_SCHEMA,
  SITE_NAME,
  SITE_URL,
  buildFaqSchema,
  buildSeoGraph,
} from "../src/data/seoConfig.js";
import {
  EXPORT_GUIDES,
  EXPORT_LANDING_PAGES,
} from "../src/data/seoContent.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DIST_DIR = path.join(ROOT, "dist");
const TODAY = "2026-12-30";

const productsJson = JSON.parse(
  fs.readFileSync(path.join(ROOT, "src", "data", "catalogueProducts.json"), "utf-8"),
);
const activeProducts = productsJson.filter((p) => p.status !== "paused");

const CORE_ROUTES = [
  {
    ...HOME_SEO,
    image: DEFAULT_OG_IMAGE,
    priority: "1.0",
    changefreq: "weekly",
    extraSchemas: [LOCAL_BUSINESS_SCHEMA],
  },
  ...Object.values(EXPORT_LANDING_PAGES).map((p) => ({
    path: p.path,
    title: p.title,
    description: p.description,
    shareDescription: p.description,
    keywords: p.keywords,
    image: `${SITE_URL}${p.heroImage}`,
    priority: "0.96",
    changefreq: "weekly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: p.division === "essentials" ? "Aavora Essentials" : "Aavora Luxury", path: p.division === "essentials" ? "/essentials" : "/luxury/brass" },
      { name: p.h1.split(":")[0], path: p.path },
    ],
    extraSchemas: [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}${p.path}#collection`,
        name: p.h1,
        description: p.description,
        url: `${SITE_URL}${p.path}`,
      },
      buildFaqSchema(p.faqs),
    ],
  })),
  {
    path: "/luxury/brass",
    title: "Aavora Luxury — Indian Brass Statues, Home Décor, Lighting, Hardware & Furniture",
    description:
      "Explore 82 commercial Indian brass export lines across statues, home decor, lighting, kitchenware, hospitality brass, architectural hardware, and Dokra craft.",
    shareDescription: BRAND_SHARE_DESCRIPTION,
    image: `${SITE_URL}/images/luxury/brass-buddha.webp`,
    priority: "0.95",
    changefreq: "weekly",
  },
  {
    path: "/essentials",
    title: "Aavora Essentials — Fresh Indian Vegetables, Whole Spices, Ground Spices & Commodities",
    description:
      "Indian agricultural export division supplying global B2B importers with fresh vegetables, whole and ground spices, pulses, rice, and oilseeds.",
    shareDescription: BRAND_SHARE_DESCRIPTION,
    image: `${SITE_URL}/images/essentials/essentials-entry-hero.webp`,
    priority: "0.98",
    changefreq: "weekly",
  },
  {
    path: "/essentials/fresh-vegetables",
    title: "Fresh Indian Vegetables Export | Onions, Potatoes, Chillies, Okra & Ginger | Aavora Essentials",
    description:
      "Source red onions, white onions, potatoes, green chillies, okra, garlic, ginger and 24 Indian fresh vegetables for air & reefer ocean export.",
    image: `${SITE_URL}/images/essentials/veg-red-onions.webp`,
    priority: "0.94",
    changefreq: "weekly",
  },
  {
    path: "/essentials/whole-spices",
    title: "Whole Indian Spices Export | Teja Chilli, Turmeric, Cumin, Pepper & Cardamom | Aavora Essentials",
    description:
      "Bulk export of 23 whole Indian spices including Teja & Kashmiri chillies, Salem/Erode turmeric fingers, Unjha cumin, black pepper, and green cardamom.",
    image: `${SITE_URL}/images/essentials/spice-turmeric-fingers.webp`,
    priority: "0.94",
    changefreq: "weekly",
  },
  {
    path: "/essentials/ground-spices",
    title: "Ground Indian Spices & Blends Export | Bulk Food Powders | Aavora Essentials",
    description:
      "Bulk turmeric powder, red/Kashmiri chilli powder, cumin powder, coriander powder, dehydrated powders, and custom blends packed 1 kg – 25 kg.",
    image: `${SITE_URL}/images/essentials/powder-turmeric.webp`,
    priority: "0.94",
    changefreq: "weekly",
  },
  {
    path: "/essentials/pulses-rice-oilseeds",
    title: "Pulses, Rice & Oilseeds Export from India | Basmati, Chickpeas & Sesame | Aavora Essentials",
    description:
      "Verified Indian Basmati & Non-Basmati rice, chickpeas, lentils, groundnuts, and sesame seeds for international wholesale commodity buyers.",
    image: `${SITE_URL}/images/essentials/agri-basmati-rice.webp`,
    priority: "0.92",
    changefreq: "weekly",
  },
  {
    path: "/essentials/bulk-orders",
    title: "Bulk Agricultural Container Orders & Reefer Export Logistics | Aavora Essentials",
    description:
      "Coordinating 20ft/40ft sea reefer containers, dry spice containers, and air freight produce shipments from Indian ports on FOB, CIF, and CFR terms.",
    image: `${SITE_URL}/images/essentials/essentials-entry-hero.webp`,
    priority: "0.88",
    changefreq: "monthly",
  },
  {
    path: "/essentials/request-quotation",
    title: "Request Agricultural Export Quotation | Aavora Essentials",
    description:
      "Submit multi-product B2B quotation requests for Indian fresh vegetables, whole spices, ground spices, rice, and pulses.",
    image: `${SITE_URL}/images/essentials/essentials-entry-hero.webp`,
    priority: "0.88",
    changefreq: "monthly",
  },
  {
    path: "/collections",
    title: "Curated Furniture & Craft Collections | Aavora Global",
    description:
      "Explore curated residential, bar, hospitality, bone inlay, mother-of-pearl, and Saudi table collections sourced across India.",
    image: `${SITE_URL}/images/saudi-tables/bone-inlay-dining-table-cascade/01.webp`,
    priority: "0.90",
    changefreq: "weekly",
  },
  {
    path: "/collections/bone-inlay",
    title: "Bone Inlay Furniture Export Collection | Aavora Global",
    description: "Handcrafted camel bone inlay dining tables, consoles, bedsides, mirrors, and bar cabinetry from Rajasthan artisans.",
    image: `${SITE_URL}/images/saudi-tables/jordan-oval-inlay-coffee-table/01.webp`,
    priority: "0.90",
    changefreq: "weekly",
  },
  {
    path: "/collections/mother-of-pearl",
    title: "Mother of Pearl Furniture Export Collection | Aavora Global",
    description: "Iridescent mother-of-pearl inlay coffee tables, consoles, and heirloom cabinets sourced for interior designers.",
    image: `${SITE_URL}/images/saudi-tables/aztec-noir-geometric-inlay-console-table/01.webp`,
    priority: "0.90",
    changefreq: "weekly",
  },
  {
    path: "/collections/statement-pieces",
    title: "Single-Piece Statement Furniture & Sculptural Artisanal Sourcing | Aavora Global",
    description: "Source single distinctive handcrafted furniture pieces, brass sculptures, and mirrors from India without container minimums.",
    image: `${SITE_URL}/images/luxury/brass-sculptures.webp`,
    priority: "0.88",
    changefreq: "weekly",
  },
  {
    path: "/collections/designer-furniture",
    title: "Designer Solid Wood Furniture & Hospitality Trade Collection | Aavora Global",
    description: "Architecture-grade timber tables, lounge seating, and hospitality furnishings for FF&E buyers worldwide.",
    image: `${SITE_URL}/images/products/rajputana-solid-wood-bar-cabinet-with-brass-work-single-door/01.webp`,
    priority: "0.88",
    changefreq: "weekly",
  },
  {
    path: "/saudi-tables",
    title: "Saudi Arabia Table Collection | Dining, Majlis Coffee & Console Tables | Aavora Global",
    description: "Curated dining, coffee, majlis and console tables sourced through India for Saudi residential, hotel, and commercial projects.",
    image: `${SITE_URL}/images/saudi-tables/tisbury-8-seater-dining-table/01.webp`,
    priority: "0.90",
    changefreq: "weekly",
  },
  {
    path: "/catalogue",
    title: "Complete Product Showroom & Catalogue | Aavora Global",
    description: "Filter verified solid timber, bone inlay, bar furniture, seating, and artisanal decor items from India.",
    image: `${SITE_URL}/images/products/the-arc-de-royale-bar-cabinet/01.webp`,
    priority: "0.92",
    changefreq: "weekly",
  },
  {
    path: "/for-designers",
    title: "For Interior Designers & Architects | Custom Trade Sourcing | Aavora Global",
    description: "India sourcing partner for moodboards, bespoke dimensions, single statement pieces, and boutique hospitality schedules.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.88",
    changefreq: "monthly",
  },
  {
    path: "/custom-sourcing",
    title: "Custom Furniture & OEM Brass Product Development | Aavora Global",
    description: "Submit drawings, CAD briefs, or reference photographs for custom Indian timber, inlay, or cast brass sourcing.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/project-sourcing",
    title: "Hotel, Villa & Commercial FF&E Project Sourcing | Aavora Global",
    description: "Coordinate multi-room BOQ schedules spanning bespoke wood furniture, brass accents, lighting, and hospitality ware.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/request-a-quote",
    title: "Request a Sourcing Quotation | Aavora Global",
    description: "Three-step B2B enquiry desk for single-piece, small-batch, wholesale, or project exports from India.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.88",
    changefreq: "monthly",
  },
  {
    path: "/guides",
    title: "Importer Sourcing Guides — Furniture, Brass, Spices & Produce from India | Aavora Global",
    description: "Original B2B sourcing guides covering how to import Indian furniture, brass handicrafts, whole and ground spices, fresh vegetables, export compliance, and supplier vetting.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.90",
    changefreq: "weekly",
  },
  ...EXPORT_GUIDES.map((g) => ({
    path: g.path,
    title: `${g.title} | Aavora Global`,
    description: g.metaDescription,
    image: DEFAULT_OG_IMAGE,
    priority: "0.85",
    changefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Buyer Guides", path: "/guides" },
      { name: g.headline, path: g.path },
    ],
    extraSchemas: [
      {
        "@type": "Article",
        headline: g.title,
        description: g.metaDescription,
        url: `${SITE_URL}${g.path}`,
      },
    ],
  })),
  {
    path: "/markets",
    title: "International Export Markets — UAE, Saudi Arabia, UK, EU & Global Shipping | Aavora Global",
    description: "Explore regional shipping corridors and buyer requirements across UAE, Saudi Arabia, Qatar, UK, Europe, North America, Australia & Singapore.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.88",
    changefreq: "monthly",
  },
  {
    path: "/about",
    title: "About Aavora Global | Indian Export & Sourcing Company",
    description: "Aavora Global is a Jodhpur, India-based international sourcing and export house spanning Aavora Luxury and Aavora Essentials.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.78",
    changefreq: "monthly",
  },
  {
    path: "/contact",
    title: "Contact Aavora Global | India Export & Sourcing Trade Desk",
    description: "Contact Aavora Global in Jodhpur, India for B2B quotations across furniture, Indian brass, spices, fresh vegetables, and agricultural exports.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/industries",
    title: "Industries We Supply | Retailers, Wholesalers, Hotels & Designers | Aavora Global",
    description: "Trade sourcing across hospitality groups, wholesalers, furniture retailers, and global importers.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.78",
    changefreq: "monthly",
  },
  {
    path: "/sourcing-solutions",
    title: "International Sourcing Solutions from India | Aavora Global",
    description: "Structured procurement coordination spanning Indian furniture, metalwork, and agricultural supply networks.",
    image: DEFAULT_OG_IMAGE,
    priority: "0.78",
    changefreq: "monthly",
  },
];

const PRODUCT_ROUTES = activeProducts.map((p) => {
  const firstImg = (p.images && p.images[0]) ? `${SITE_URL}${p.images[0]}` : DEFAULT_OG_IMAGE;
  return {
    path: `/catalogue/${p.slug}`,
    title: `${p.name} | ${p.category} Export | Aavora Global`,
    description: `${p.name} — ${p.category}. ${(p.description || "").slice(0, 125).trim()}`,
    image: firstImg,
    priority: "0.70",
    changefreq: "monthly",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Catalogue", path: "/catalogue" },
      { name: p.name, path: `/catalogue/${p.slug}` },
    ],
    extraSchemas: [
      {
        "@type": "Product",
        name: p.name,
        category: p.category,
        description: p.description,
        image: firstImg,
        material: p.material || undefined,
      },
    ],
  };
});

const ALL_ROUTES = [...CORE_ROUTES, ...PRODUCT_ROUTES];

function escHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function generateSitemap() {
  const items = ALL_ROUTES.map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), xml, "utf-8");
  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), xml, "utf-8");
  }
  console.log(`Generated sitemap.xml with ${ALL_ROUTES.length} URLs.`);
}

function injectRouteMeta(baseHtml, route) {
  const cleanTitle = route.title.includes(SITE_NAME) ? route.title : `${route.title} | ${SITE_NAME}`;
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const ogDesc = route.shareDescription || route.description;
  const imgUrl = route.image || DEFAULT_OG_IMAGE;

  const breadcrumbs = route.breadcrumbs || [
    { name: "Home", path: "/" },
    ...(route.path !== "/" ? [{ name: cleanTitle.replace(` | ${SITE_NAME}`, ""), path: route.path }] : []),
  ];
  const graphJson = JSON.stringify(
    buildSeoGraph({ breadcrumbs, extraSchemas: route.extraSchemas || [] }),
  );

  let html = baseHtml;
  html = html.replace(/<title>.*?<\/title>/is, `<title>${escHtml(cleanTitle)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[^>]*>/is,
    `<meta name="description" content="${escHtml(route.description)}" />`,
  );
  if (route.keywords) {
    html = html.replace(
      /<meta\s+name="keywords"[^>]*>/is,
      `<meta name="keywords" content="${escHtml(route.keywords)}" />`,
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"[^>]*>/is,
    `<link rel="canonical" href="${escHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"[^>]*>/is,
    `<meta property="og:url" content="${escHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/is,
    `<meta property="og:title" content="${escHtml(cleanTitle)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/is,
    `<meta property="og:description" content="${escHtml(ogDesc)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"[^>]*>/is,
    `<meta property="og:image" content="${escHtml(imgUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*>/is,
    `<meta name="twitter:title" content="${escHtml(cleanTitle)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[^>]*>/is,
    `<meta name="twitter:description" content="${escHtml(ogDesc)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[^>]*>/is,
    `<meta name="twitter:image" content="${escHtml(imgUrl)}" />`,
  );
  html = html.replace(
    /<script id="aavora-structured-data"[^>]*>[\s\S]*?<\/script>/i,
    `<script id="aavora-structured-data" type="application/ld+json">${graphJson}</script>`,
  );
  return html;
}

function prerenderDistHtmlShells() {
  const indexPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error("dist/index.html missing — run vite build first.");
  }
  const baseHtml = fs.readFileSync(indexPath, "utf-8");

  let written = 0;
  for (const r of ALL_ROUTES) {
    const outHtml = injectRouteMeta(baseHtml, r);
    if (r.path === "/") {
      fs.writeFileSync(indexPath, outHtml, "utf-8");
    } else {
      const subDir = path.join(DIST_DIR, r.path.replace(/^\/+/, "").replace(/\//g, path.sep));
      fs.mkdirSync(subDir, { recursive: true });
      fs.writeFileSync(path.join(subDir, "index.html"), outHtml, "utf-8");
    }
    written++;
  }
  console.log(`Pre-rendered SEO HTML shells in dist/: ${written} routes.`);
}

generateSitemap();
if (fs.existsSync(DIST_DIR)) {
  prerenderDistHtmlShells();
}
