# Aavora Global Website

Responsive React + Vite landing page for Aavora Global, an India-based furniture sourcing and trade agency. The site describes sourcing and manufacturing coordination with partners in Jodhpur; it does not claim that Aavora owns a factory.

## Run locally

```sh
npm install
npm run dev
```

Create a local `.env` from `.env.example` to set public configuration values. Do not put secrets in `VITE_` variables; Vite embeds them in the client bundle.

## Enquiry responses in Google Sheets

The form can append enquiries to the `Enquiries` tab in the `Aavora Website Responses` spreadsheet through the Apps Script web app in `apps-script/Code.gs`. The first accepted enquiry creates the tab and its headers. The web app validates the required fields, stores an optional reference file (JPG, PNG, WebP, AVIF or PDF, up to 5 MB) in the deploying account's Drive, and writes its Drive link into the sheet. The script does not make uploaded files public; their access follows that account's Drive permissions.

### One-time Apps Script setup

1. Open the response spreadsheet and choose **Extensions → Apps Script**.
2. Replace the editor's `Code.gs` with [`apps-script/Code.gs`](./apps-script/Code.gs).
3. In **Project Settings**, enable **Show "appsscript.json" manifest file in editor**, then replace the manifest with [`apps-script/appsscript.json`](./apps-script/appsscript.json).
4. In **Project Settings → Script properties**, add `SPREADSHEET_ID` with the ID from the spreadsheet URL (the text between `/d/` and `/edit`).
5. Save, choose **Deploy → New deployment → Web app**, set **Execute as** to yourself and access to **Anyone**, then deploy. Review and approve Google's requested Sheets and Drive permissions in your own account. Copy the deployed URL ending in `/exec`.
6. The current public Apps Script `/exec` URL is configured in `.env.production`; rebuild and redeploy the site after changing the Apps Script deployment. For local testing, put the same value in `.env` and restart Vite. A hosting provider can override `VITE_ENQUIRY_API_URL` in its build environment.

The endpoint URL is public client-side configuration, not a secret. The browser posts through a hidden iframe because Apps Script web apps do not provide a normal cross-origin `fetch` response. The form only shows success when it receives the matching Apps Script confirmation; if confirmation times out, it warns that delivery could not be verified and reuses an idempotency ID on an unchanged retry.

The web app is publicly reachable so website visitors can submit it. The script includes server-side validation and a honeypot, but these are not a substitute for CAPTCHA or stronger abuse controls. Keep the spreadsheet private, review Drive sharing, and finalize data-retention/privacy details before production. Do not put credentials in any `VITE_` variable; Vite embeds those values in the public client bundle.

## Business contact configuration

Set these variables only after the details have been verified:

- `VITE_CONTACT_EMAIL`
- `VITE_WHATSAPP_NUMBER` (international format; digits only recommended)
- `VITE_LINKEDIN_URL` (HTTPS LinkedIn company page)

The website shows a configuration notice instead of inventing contact details when a value is missing. Update the privacy information and publish the final data-handling policy before enabling the enquiry backend.

## Build

```sh
npm run build
npm run preview
```

Furniture photographs are editorial references delivered by Unsplash's image CDN in an optimized format where supported. They are not represented as photographs of Aavora's manufacturing partners' products. Replace them with authorized partner photography when available.
