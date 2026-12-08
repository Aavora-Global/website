import catalogueProducts from "./catalogueProducts.json";
import saudiTables from "./saudiTables.json";

export const AVAILABILITY_STATUSES = [
  "Ready to source",
  "Made to order",
  "Availability to be confirmed",
  "Custom enquiry",
];

function normalizeKey(name) {
  return String(name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function resolveAvailability(item) {
  const mat = (item.material || "").toLowerCase();
  const custom = (item.customization || item.variations || "").toLowerCase();
  if (mat.includes("bone") || mat.includes("mother of pearl") || mat.includes("mop")) {
    return "Made to order";
  }
  if (custom.includes("custom")) {
    return "Custom enquiry";
  }
  return "Availability to be confirmed";
}

// Merge verified collections cleanly, keeping single unified schema
const mergedMap = new Map();

for (const item of saudiTables) {
  const key = normalizeKey(item.name);
  if (!mergedMap.has(key)) {
    mergedMap.set(key, {
      id: item.id,
      aavoraRef: item.aavoraRef || item.id.toUpperCase(),
      slug: item.slug,
      name: item.name,
      category: item.category,
      material: item.material || "",
      dimensions: item.dimensions || "",
      finish: item.finish || "",
      description: item.description || "",
      construction: item.construction || "",
      variations: item.variations || "",
      application: item.application || "",
      images: item.images || [],
      availabilityStatus: resolveAvailability(item),
      fromSaudiTables: true,
    });
  }
}

for (const item of catalogueProducts) {
  if (item.status !== "active") continue;
  const key = normalizeKey(item.name);
  if (!mergedMap.has(key)) {
    mergedMap.set(key, {
      id: item.id,
      aavoraRef: item.aavoraRef || item.id.toUpperCase(),
      slug: item.slug,
      name: item.name,
      category: item.subcategory || item.category,
      broadCategory: item.category,
      material: item.material || "",
      dimensions: item.dimensions || "",
      finish: item.finish || "",
      description: item.description || "",
      construction: "",
      variations: item.customization || "",
      application: "",
      images: item.images || [],
      availabilityStatus: resolveAvailability(item),
      fromSaudiTables: false,
    });
  }
}

export const ALL_VERIFIED_PRODUCTS = Array.from(mergedMap.values());

export function getStrategicCollectionProducts(collectionSlug) {
  return ALL_VERIFIED_PRODUCTS.filter((item) => {
    const blob = `${item.name} ${item.category} ${item.broadCategory || ""} ${item.material}`.toLowerCase();
    if (collectionSlug === "bone-inlay") {
      return blob.includes("bone");
    }
    if (collectionSlug === "mother-of-pearl") {
      return blob.includes("mother of pearl") || /\bmop\b/.test(blob);
    }
    if (collectionSlug === "statement-pieces") {
      return (
        blob.includes("mirror") ||
        blob.includes("tray") ||
        blob.includes("platter") ||
        blob.includes("bowl") ||
        blob.includes("plate") ||
        blob.includes("tapestry") ||
        blob.includes("lamp") ||
        blob.includes("stand") ||
        blob.includes("pharaoh") ||
        blob.includes("drum") ||
        blob.includes("peacock") ||
        blob.includes("augusta") ||
        blob.includes("bar cabinet")
      );
    }
    if (collectionSlug === "designer-furniture") {
      return (
        item.fromSaudiTables ||
        blob.includes("solid") ||
        blob.includes("mango") ||
        blob.includes("sheesham") ||
        blob.includes("oak") ||
        blob.includes("sofa") ||
        blob.includes("chair") ||
        blob.includes("bed") ||
        blob.includes("sideboard") ||
        blob.includes("bookcase") ||
        blob.includes("dining") ||
        blob.includes("coffee") ||
        blob.includes("console") ||
        blob.includes("study") ||
        blob.includes("desk")
      );
    }
    return false;
  });
}

export const STRATEGIC_COLLECTIONS = [
  {
    slug: "bone-inlay",
    number: "01",
    title: "Bone Inlay",
    shortTitle: "Bone Inlay Collection",
    path: "/collections/bone-inlay",
    pdfUrl: "/catalogues/aavora-bone-inlay-mother-of-pearl-collection.pdf",
    heroImage: "/images/products/aztec-noir-geometric-inlay-console-table/01.webp",
    summary:
      "Hand-cut geometric and floral bone inlay coffee tables, consoles, cabinets, chests, dining silhouettes, and bedside pieces.",
  },
  {
    slug: "mother-of-pearl",
    number: "02",
    title: "Mother of Pearl",
    shortTitle: "Mother of Pearl Collection",
    path: "/collections/mother-of-pearl",
    pdfUrl: "/catalogues/aavora-bone-inlay-mother-of-pearl-collection.pdf",
    heroImage: "/images/saudi-tables/overlay-blanca-mother-of-pearl-drum-table/01.webp",
    summary:
      "Luminous natural shell inlay cabinets, console desks, sculptural coffee tables, bedside chests, and accent drums.",
  },
  {
    slug: "statement-pieces",
    number: "03",
    title: "Statement Handicrafts",
    shortTitle: "Statement Pieces",
    path: "/collections/statement-pieces",
    pdfUrl: "/catalogues/aavora-saudi-statement-pieces.pdf",
    heroImage: "/images/products/vyas-carved-mirror/01.webp",
    summary:
      "One-off mirrors, sculpted occasional drums, Pharaoh-edition inlay pieces, carved chests, and handcrafted home accents.",
  },
  {
    slug: "designer-furniture",
    number: "04",
    title: "Designer Furniture Sourcing",
    shortTitle: "Designer Furniture",
    path: "/collections/designer-furniture",
    pdfUrl: "/catalogues/aavora-designer-trade-collection.pdf",
    heroImage: "/images/saudi-tables/tisbury-8-seater-dining-table/01.webp",
    summary:
      "Solid wood dining tables, architectural sofas, rattan cabinetry, study desks, and custom project furniture.",
  },
];
