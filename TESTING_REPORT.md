# Aavora Global — Website Redesign & Catalogue Testing Report

**Environment Tested:** Vite `v6.4.6` production build (`npm run build`) served via `vite preview` on `http://127.0.0.1:4173`, verified with headless Chromium (Playwright Python).

---

## 1. Build & Content Audit Verification

| Check | Result | Observed Details |
| --- | --- | --- |
| Production Build (`npm run build`) | PASS | `2047` modules transformed, built in `9.37s`; `dist/index.html` (`1.57 kB`), `dist/assets/index-BS-4UD5A.css` (`40.07 kB`), `dist/assets/index-Qr1WcS1p.js` (`457.60 kB`) |
| Static Text & Domain Audit (`audit_website_strings.py`) | PASS | `0` occurrences of old Gmail (`aavoraglobal@gmail.com`), external supplier URLs (`casagold.in` / `lakkadhaara.com`), or standalone placeholder words across `src/`, `public/`, `index.html`, and Markdown docs |
| Sitemap Generation (`public/sitemap.xml`) | PASS | `71` URLs (`7` static pages + `64` individual `/catalogue/<slug>` product pages) |
| Catalogue Asset Validation | PASS | `64` active products (`8` across each of the `8` categories) with `0` broken images across all `.product-card img` elements in `/catalogue` |

---

## 2. Route, Metadata & Layout Verification (Desktop `1440×900`)

All 8 routes loaded with zero console errors, zero page errors, zero failed network requests (`HTTP >= 400`), valid canonical tags, `rudrapratap@aavoraglobal.in` displayed cleanly, `aavoraglobal@gmail.com` absent, and zero horizontal overflow (`scrollWidth <= clientWidth`):

| Route | Document Title | Main `<h1>` | Canonical URL | Broken Images |
| --- | --- | --- | --- | --- |
| `/` | `Aavora Global — Furniture Sourcing from India` | `Distinctive Furniture. Sourced from India. Connected to the World.` | `https://aavoraglobal.in/` | `0` |
| `/collections` | `Furniture Collections \| Aavora Global` | `Collections by Space & Craft` | `https://aavoraglobal.in/collections` | `0` |
| `/catalogue` | `Digital Furniture Catalogue \| Aavora Global` | `Curated Furniture Catalogue` | `https://aavoraglobal.in/catalogue` | `0` |
| `/catalogue/proctor-curved-sofa` | `Proctor Curved Sofa — Living & Lounge \| Aavora Global` | `Proctor Curved Sofa` | `https://aavoraglobal.in/catalogue/proctor-curved-sofa` | `0` |
| `/sourcing-solutions` | `Sourcing Solutions \| Aavora Global` | `Sourcing Solutions` | `https://aavoraglobal.in/sourcing-solutions` | `0` |
| `/industries` | `Industries We Serve \| Aavora Global` | `Industries We Serve` | `https://aavoraglobal.in/industries` | `0` |
| `/about` | `About Aavora Global` | `About Aavora Global` | `https://aavoraglobal.in/about` | `0` |
| `/contact` | `Contact Aavora Global` | `Discuss Your Sourcing Requirements` | `https://aavoraglobal.in/contact` | `0` |

---

## 3. Interactive Functional Checks

| Interaction | Expected Behaviour | Observed Output | Status |
| --- | --- | --- | --- |
| Initial Catalogue Render | Load all active products | `64` cards rendered | PASS |
| Category Pill Filter (`Hospitality & Bar Furniture`) | Filter strictly to bar/hospitality items | `8` cards rendered | PASS |
| Keyword Search (`"Wood"`) | Filter across names, materials, finishes & descriptions | `48` matching cards rendered | PASS |
| Material Dropdown (`"Bone Inlay"`) | Filter matching material specifications | `17` matching cards rendered | PASS |
| Sort (`name-asc`) & Clear Filters | Restore full count sorted A–Z (`Alpha Cabinet` first) | `64` cards restored | PASS |
| Product Quote Modal | Opens prefilled with selected item & closes via close button | `modal_open: true`, `modal_title: "Alpha Cabinet"`, `modal_closed: true` | PASS |
| Product Detail Image Gallery | Switch main image when clicking secondary thumbnails | `3` thumbnails rendered on `/catalogue/proctor-curved-sofa`; clicking thumbnail `2` updated main `<img>` `src` | PASS |
| WhatsApp Pre-filled CTA | Links to `+91 7300792827` with item name and `aavoraglobal.in` link | Contains `https://wa.me/917300792827` | PASS |
| Mobile Navigation Drawer (`390×844`) | Hamburger button toggles `#primary-navigation.is-open` | `mobile_menu_open: true` | PASS |

---

## 4. Responsive Viewport Checks (`390×844`)

| Viewport | Route | Horizontal Overflow |
| --- | --- | --- |
| `390×844` | `/` | `false` (`0px` overflow) |
| `390×844` | `/catalogue` | `false` (`0px` overflow) |
| `390×844` | `/catalogue/proctor-curved-sofa` | `false` (`0px` overflow) |
| `390×844` | `/contact` | `false` (`0px` overflow) |

---

## 5. Manual Note on External Backend Submission

Live Apps Script form submission (`VITE_ENQUIRY_API_URL`) was preserved intact from `src/App.jsx` (`POST` via hidden form + `window.top.postMessage`), including category mapping via `getAppsScriptCategory()`, without sending synthetic test spam to the production Google Sheet. Form validation and modal rendering were verified in headless Chromium; live spreadsheet receipt can be checked by submitting a single real enquiry after Vercel deployment.
