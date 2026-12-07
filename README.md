# Aavora Global — Website & Digital Furniture Catalogue

**Aavora Global** (`https://aavoraglobal.in`) is an international furniture sourcing and trade intermediary based in Jodhpur, Rajasthan, India.

This repository powers the multi-page digital showroom, curated product catalogue, B2B sourcing workflow overview, and live enquiry intake system.

---

## Routes & Architecture

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `HomePage` | Editorial hero, positioning, 8 collection cards, industries, featured catalogue pieces, process & enquiry |
| `/collections` | `CollectionsPage` | Overview of all 8 furniture categories with live product counts |
| `/catalogue` | `CataloguePage` | Interactive digital showroom with search, category tabs, material filter, sort, and instant quote modal across 8 categories (`Hospitality & Bar Furniture`, `Living & Lounge`, `Dining & Entertainment`, `Bedroom Furniture`, `Office & Storage`, `Designer Furniture`, `Home Décor & Lighting`, `Serveware & Tabletop`) |
| `/catalogue/:slug` | `ProductDetailPage` | Multi-angle image gallery, verified specs, JSON-LD Product schema, similar pieces, WhatsApp & Quote actions |
| `/sourcing-solutions` | `SourcingSolutionsPage` | Sourcing capabilities & 5-stage international project workflow |
| `/industries` | `IndustriesPage` | Residential, hospitality, commercial, F&B, and retail trade segments |
| `/about` | `AboutPage` | Aavora Global sourcing model and verified contact information |
| `/contact` | `ContactPage` | Direct email/WhatsApp trade contact and Google Apps Script B2B enquiry form |

Detailed instructions for maintaining `src/data/catalogueProducts.json` and WebP assets are in [CATALOGUE_GUIDE.md](./CATALOGUE_GUIDE.md).

---

## Local Development

```bash
npm install
npm run dev
```

To build and test the production bundle locally:

```bash
npm run build
npm run preview
```

---

## Trade Enquiry Backend (Google Apps Script)

Enquiry forms (on `/contact`, `/`, and `QuoteModal`) submit via hidden form `POST` to the deployed Google Apps Script web app configured in `.env` and `.env.production`:

```env
VITE_ENQUIRY_API_URL=https://script.google.com/macros/s/.../exec
```

The backend source lives in `apps-script/Code.gs`. It validates required fields (`fullName`, `companyName`, `email`, `country`, `buyerType`, `category`, `details`, `consent`), stores submissions in Google Sheets + Google Drive, and notifies `window.top.postMessage`.

---

## Vercel Deployment Instructions

1. Ensure the GitHub repository (`https://github.com/Aavora-Global/website`) is up to date.
2. In Vercel (`vercel.com`), import the repository (or trigger a redeploy if already linked):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Verify Environment Variables in Vercel Project Settings:
   - `VITE_ENQUIRY_API_URL` = your deployed Google Apps Script `/exec` URL.
4. `vercel.json` is included in the root so all React Router paths (`/catalogue`, `/catalogue/:slug`, `/collections`, etc.) rewrite cleanly to `/index.html` with `200` status, and `/images/products/*` receive long-lived cache headers.
5. Attach custom domain `aavoraglobal.in` (and `www.aavoraglobal.in` redirecting to root) in **Vercel -> Settings -> Domains**.
6. Submit `https://aavoraglobal.in/sitemap.xml` in Google Search Console after deployment.

---

## Official Contact

- **Website:** https://aavoraglobal.in
- **Email:** rudrapratap@aavoraglobal.in
- **WhatsApp:** +91 7877504554
- **Location:** Jodhpur, Rajasthan, India
