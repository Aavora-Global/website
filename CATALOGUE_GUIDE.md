# Aavora Global — Digital Product Catalogue Management Guide

This guide explains how products, categories, and photography are structured in the Aavora Global web application (`https://aavoraglobal.in`), and how to add, edit, or hide catalogue items safely.

---

## 1. Repository Structure for the Catalogue

```text
├── public/
│   ├── images/
│   │   └── products/
│   │       └── <product-slug>/
│   │           ├── 01.webp        # Primary card & hero view (required)
│   │           ├── 02.webp        # Gallery angle 2 (optional)
│   │           └── 03.webp        # Gallery angle 3 (optional)
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── data/
    │   ├── catalogue.js           # Category metadata, material filter helpers, lookup helpers
    │   └── catalogueProducts.json # Master product array (single source of truth)
    ├── components/
    │   ├── ProductCard.jsx        # Reusable catalogue grid card
    │   └── QuoteModal.jsx         # Product-prefilled enquiry modal
    └── pages/
        ├── CollectionsPage.jsx    # Category overview (/collections)
        ├── CataloguePage.jsx      # Searchable & filterable showroom (/catalogue)
        └── ProductDetailPage.jsx  # Full specification & gallery view (/catalogue/:slug)
```

---

## 2. Supported Product Categories

Every product `category` in `src/data/catalogueProducts.json` must match one of the eight canonical categories defined in `src/data/catalogue.js`:

1. `Hospitality & Bar Furniture`
2. `Living & Lounge`
3. `Dining & Entertainment`
4. `Bedroom Furniture`
5. `Office & Storage`
6. `Designer Furniture`
7. `Home Décor & Lighting`
8. `Serveware & Tabletop`

---

## 3. Product JSON Schema

Each entry in `src/data/catalogueProducts.json` follows this schema:

```json
{
  "id": "ag-cat-001",
  "slug": "example-solid-wood-console",
  "name": "Example Solid Wood Console",
  "category": "Living & Lounge",
  "subcategory": "Console Table",
  "sourceBrand": "CasaGold",
  "sourceUrl": "",
  "material": "Solid Mango Wood & Brass",
  "finish": "Walnut Stain",
  "dimensions": "140 cm W x 40 cm D x 78 cm H",
  "customization": "Dimensions and polish finishes can be discussed for project orders",
  "description": "Concise, factual product summary taken from verified source details.",
  "images": [
    "/images/products/example-solid-wood-console/01.webp",
    "/images/products/example-solid-wood-console/02.webp"
  ],
  "featured": true,
  "status": "active"
}
```

### Field Notes
- **`slug`**: URL-safe kebab-case identifier (must be unique). Powers `/catalogue/<slug>`.
- **`material` / `finish` / `dimensions` / `customization`**: Leave as `""` (empty string) when not verified from the supplier source. The UI automatically omits blank fields instead of displaying placeholders or invented claims.
- **`images`**: Relative public paths pointing to `.webp` files in `public/images/products/<slug>/`. Recommended size: longest side `1200px`, WebP quality `~84` (`60–150 KB` per image).
- **`featured`**: `true` promotes the item on the homepage Featured Products grid (and default "Featured Curated" sort).
- **`status`**: `"active"` shows the item across `/catalogue`, `/collections`, and `/catalogue/:slug`. Change to `"inactive"` to hide an item without deleting its record.

---

## 4. Step-by-Step: How to Add a New Product

1. **Prepare Photography**:
   - Export 1 to 3 clear product photographs in `.webp` format (named `01.webp`, `02.webp`, `03.webp`).
   - Save them inside `public/images/products/<your-product-slug>/`.
2. **Add Product Entry**:
   - Open `src/data/catalogueProducts.json`.
   - Append a new JSON object with a unique `id`, unique `slug`, verified `category`, factual `description`, and verified specifications.
3. **Update `sitemap.xml` (recommended for SEO)**:
   - Add `<url><loc>https://aavoraglobal.in/catalogue/<your-product-slug></loc></url>` to `public/sitemap.xml`.
4. **Verify Locally**:
   - Run `npm run build` and check `/catalogue/<your-product-slug>` in preview mode to confirm all images load with `0` errors.

---

## 5. How to Temporarily Hide or Edit a Product

- **Hide without deleting**: Set `"status": "inactive"` on the item in `src/data/catalogueProducts.json`.
- **Edit details**: Update `description`, `material`, `dimensions`, `finish`, or `featured` directly in `src/data/catalogueProducts.json` and rebuild (`npm run build`).
