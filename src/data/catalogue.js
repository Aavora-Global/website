import productsData from "./catalogueProducts.json";

export const CATALOGUE_CATEGORIES = [
  {
    name: "Hospitality & Bar Furniture",
    slug: "hospitality-bar",
    number: "01",
    shortLabel: "Hospitality & Bar",
    description:
      "Statement bar cabinets, rattan drinks carts, sculptural bar counters, and counter seating curated for hotels, lounges, and entertaining residences.",
    pieces: "Bar cabinets · Drinks carts · Bar counters · Bar stools",
    image: "/images/products/elephanta-wave-bar-cabinet/01.webp",
    appsScriptCategory: "Hospitality Furniture",
  },
  {
    name: "Living & Lounge",
    slug: "living-lounge",
    number: "02",
    shortLabel: "Living & Lounge",
    description:
      "Tactile chenille and curved bouclé sofas, natural cane lounge armchairs, solid walnut consoles, and bone-inlay centre tables.",
    pieces: "Sofas · Lounge chairs · Coffee tables · Console tables",
    image: "/images/products/vesper-sofa/01.webp",
    appsScriptCategory: "Living Room Furniture",
  },
  {
    name: "Dining & Entertainment",
    slug: "dining-entertainment",
    number: "03",
    shortLabel: "Dining & Entertainment",
    description:
      "Solid oak pedestal and artisanal inlay dining tables paired with woven-cane dining chairs and expressive statement sideboards.",
    pieces: "Dining tables · Dining chairs · Buffets · Sideboards",
    image: "/images/products/harrison-dining-table/01.webp",
    appsScriptCategory: "Dining Furniture",
  },
  {
    name: "Bedroom Furniture",
    slug: "bedroom-furniture",
    number: "04",
    shortLabel: "Bedroom",
    description:
      "Solid mango wood and arched upholstered beds, geometric inlay bedside tables, brass-clad wardrobes, and bedroom benches.",
    pieces: "Beds · Bedside tables · Wardrobes · Benches · Chests",
    image: "/images/products/aria-arch-upholstered-bed/01.webp",
    appsScriptCategory: "Bedroom Furniture",
  },
  {
    name: "Office & Storage",
    slug: "office-storage",
    number: "05",
    shortLabel: "Office & Storage",
    description:
      "Stone-topped and bone-inlay study desks, architectural mango wood bookcases, rattan media units, and storage cabinetry.",
    pieces: "Study desks · Bookcases · Storage cabinets · Media units",
    image: "/images/products/joanna-study-desk/01.webp",
    appsScriptCategory: "Contemporary Furniture",
  },
  {
    name: "Designer Furniture",
    slug: "designer-furniture",
    number: "06",
    shortLabel: "Designer Furniture",
    description:
      "Hand-carved wooden chests, webbed rattan sideboards, traditional architectural jharokhas, and collectible bone-inlay pieces.",
    pieces: "Bone inlay · Mother of pearl · Carved wood · Rattan",
    image: "/images/products/the-isis-coffee-table-the-pharaoh-collection/01.webp",
    appsScriptCategory: "Bespoke / Custom Furniture",
  },
  {
    name: "Home Décor & Lighting",
    slug: "home-decor-lighting",
    number: "07",
    shortLabel: "Home Décor",
    description:
      "Hand-carved mango wood and architectural full-length mirrors, sculptural gold-leaf table lamps, and hand-knotted textiles.",
    pieces: "Carved mirrors · Metal mirrors · Lamps · Tapestries",
    image: "/images/products/metal-arch-full-length-mirror-with-stand/01.webp",
    appsScriptCategory: "Contemporary Furniture",
  },
  {
    name: "Serveware & Tabletop",
    slug: "serveware-tabletop",
    number: "08",
    shortLabel: "Serveware & Tabletop",
    description:
      "Hand-carved wooden serving plates and bowls, bone-inlay display stands, and tailored leather trays for retail and hospitality.",
    pieces: "Serving trays · Carved wooden plates · Display stands",
    image: "/images/products/opulence-tray-platter-set/01.webp",
    appsScriptCategory: "Multiple Categories",
  },
];

export const MATERIAL_FILTERS = [
  "All Materials",
  "Solid Wood",
  "Bone Inlay",
  "Mother of Pearl",
  "Rattan & Cane",
  "Upholstery & Fabric",
  "Metal & Brass",
  "Stone & Glass",
];

export const activeProducts = productsData.filter((item) => item.status === "active");

export function matchesMaterialFilter(product, filter) {
  if (!filter || filter === "All Materials") return true;
  const mat = `${product.material || ""} ${product.finish || ""}`.toLowerCase();
  switch (filter) {
    case "Solid Wood":
      return /\b(wood|teak|oak|mango|sheesham|sagwaan|plywood)\b/.test(mat);
    case "Bone Inlay":
      return /\bbone\b/.test(mat);
    case "Mother of Pearl":
      return /\bmother of pearl|\bmop\b/.test(mat);
    case "Rattan & Cane":
      return /\b(rattan|cane|danish cord)\b/.test(mat);
    case "Upholstery & Fabric":
      return /\b(upholster|boucl|velvet|chenille|fabric|sherpa|leather|tapestry)\b/.test(mat);
    case "Metal & Brass":
      return /\b(brass|iron|steel|aluminium|metal)\b/.test(mat);
    case "Stone & Glass":
      return /\b(stone|marble|glass|mirror)\b/.test(mat);
    default:
      return true;
  }
}

export function getProductBySlug(slug) {
  return activeProducts.find((p) => p.slug === slug) || null;
}

export function getSimilarProducts(product, limit = 4) {
  if (!product) return [];
  const sameCategory = activeProducts.filter(
    (p) => p.slug !== product.slug && p.category === product.category,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = activeProducts.filter(
    (p) => p.slug !== product.slug && p.category !== product.category && p.featured,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAppsScriptCategory(catalogueCategory) {
  const found = CATALOGUE_CATEGORIES.find((c) => c.name === catalogueCategory);
  return found ? found.appsScriptCategory : "Multiple Categories";
}
