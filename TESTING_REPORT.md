# Aavora Global — Website Audit, Repair & Verification Report

## 1. Root Causes Identified & Resolved
1. **Collapsed / Invisible Homepage Sections:** `HomePage.jsx` wrapped all sections below Hero in Framer Motion `whileInView` (`initial: { opacity: 0, y: 18 }`, `amount: 0.14`) and `.hero-content` used an `opacity: 0` keyframe delay. On initial paint, tall sections, or fast scrolls, sections remained invisible (`opacity: 0.001`), showing Hero followed by empty canvas before Footer. Removed scroll-blocking `opacity: 0` traps across Hero and all 11 homepage sections.
2. **Legacy 14-Field Forms Left Live on Quote Routes:** `/request-a-quote` (`RequestQuotePage.jsx`), `/for-designers` / `/designers` (`DesignersPage.jsx`), `/custom-sourcing` (`CustomSourcingPage.jsx`), `/project-sourcing` (`ProjectSourcingPage.jsx`), and `/saudi-tables` (`SaudiTablesPage.jsx`) still rendered legacy multi-field `TradeEnquiryForm` / `SaudiEnquiryForm` components. Replaced all instances with the 3-step `ConsultationWizard` and removed `TradeEnquiryForm.jsx` and `SaudiEnquiryForm.jsx`.
3. **Misplaced Consent Checkbox Tick (`✓`):** `.consent-box` and `.consent-mark` lacked positioning styles in `src/styles.css`, causing the checkmark icon to drop below the checkbox. Fixed with relative/absolute grid overlay and checked state styling.
4. **Low-Contrast Eyebrow on Inner Pages & Orphan Grid Rows:** `.page-hero-band .hero-eyebrow` rendered light cream `#e2d4c0` on pale beige `#ebe6dd`, and homepage collection/industry layouts had uneven rows and pill-like industry buttons. Redesigned the 7-item industry grid (`editorial-industry-grid`), 8-collection/8-product grids, and inner hero contrast (`#7b613f`).
5. **Product Image Decoding & Missing Route Alias:** Enabled eager synchronous decoding for homepage showcase cards (`ProductCard` `priority` prop) and registered `/for-designers` alongside `/designers` in `App.jsx`.
6. **Backend Compatibility (`apps-script/Code.gs`):** Updated `validateEnquiry_` so optional buyer fields (`companyName`, `buyerType`, `category`) fall back safely without breaking the 14-column Google Sheet schema or 5 MB Drive attachment upload validation.

## 2. Modified, Created & Removed Files
- **Created:** `src/components/ui.jsx` (`IconText`, `PrimaryButton`, `SecondaryButton`, `SectionHeading`, `NavigationLink`, `EnquiryOption`)
- **Modified:**
  - `src/App.jsx`
  - `src/pages/HomePage.jsx`
  - `src/pages/RequestQuotePage.jsx`
  - `src/pages/ContactPage.jsx`
  - `src/pages/DesignersPage.jsx`
  - `src/pages/CustomSourcingPage.jsx`
  - `src/pages/ProjectSourcingPage.jsx`
  - `src/pages/SaudiTablesPage.jsx`
  - `src/components/ConsultationWizard.jsx`
  - `src/components/Layout.jsx`
  - `src/components/BrandLogo.jsx`
  - `src/components/ProductCard.jsx`
  - `src/styles.css`
  - `apps-script/Code.gs`
- **Removed:**
  - `src/components/TradeEnquiryForm.jsx`
  - `src/components/SaudiEnquiryForm.jsx`

## 3. Build, Confidentiality & Visual Playwright Verification
- **Production Build (`npm run build`):** Exited cleanly with code `0`.
- **Supplier Confidentiality Scan (`audit_confidentiality.py` + `dist/` regex scan):** `Total leak candidates: 0`; 0 occurrences of private supplier names, supplier URLs, or public emails in bundle or rendered HTML/DOM.
- **Playwright Live Browser Verification (`vite preview` @ `127.0.0.1:4173`):**
  - Routes tested across `360×800`, `390×844`, `768×1024`, `1366×768`, `1440×900`, and `1920×1080` (72 route × viewport checks):
    `/`, `/collections`, `/for-designers`, `/designers`, `/custom-sourcing`, `/project-sourcing`, `/about`, `/contact`, `/request-a-quote`, `/saudi-tables`, `/catalogue`, `/collections/bone-inlay`
  - All 11 homepage sections (`hero`, `sourcing-approach`, `industries`, `collections`, `bone-inlay-feature`, `statement-pieces`, `for-designers`, `custom-sourcing`, `project-sourcing`, `final-cta-band`, `site-footer`) rendered at `opacity: 1` with positive heights and loaded images.
  - Zero console/page runtime errors, zero horizontal overflow across all 72 viewport checks, floating WhatsApp absent on interactive wizard pages (`/request-a-quote`, `/contact`) and present with safe-area clearances everywhere else (`https://wa.me/917300792827`).
  - **Live Backend + Attachment Test:** Submitted a clearly flagged `[QA AUTOMATED VERIFICATION TEST - IGNORE LEAD]` 3-step consultation enquiry with a `qa_test_upload.png` upload on `/request-a-quote` and confirmed live Google Apps Script `postMessage` confirmation (`"Enquiry Received."` / `"Thank you. Your enquiry has reached our sourcing desk. Our team will review your requirements and get back to you."`).
  - **Artifacts Verified Visually:** `after_home_1440.png`, `after_home_390.png`, `after_request_quote_1440.png`, `after_wizard_confirmed_1366.png`.

## 4. Remaining Notes
- `apps-script/Code.gs` was updated in the repository so omitted `companyName` / `buyerType` / `category` fields also default safely server-side; deploy the updated Apps Script web app version in Google Apps Script if you later pass non-default values outside `ConsultationWizard`'s mapped allowlist (note: `ConsultationWizard.jsx` already maps every payload into the existing allowlist, verified working live against the deployed web app).
- Also deploy/push the built changes (`git add` & `git push`) when ready to update live hosting at `https://aavoraglobal.in`.
