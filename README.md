# Aavora Global Website

Responsive React + Vite landing page for Aavora Global, an India-based furniture sourcing and trade agency. The site describes sourcing and manufacturing coordination with partners in Jodhpur; it does not claim that Aavora owns a factory.

## Run locally

```sh
npm install
npm run dev
```

Create a local `.env` from `.env.example` to set public configuration values. Do not put secrets in `VITE_` variables; Vite embeds them in the client bundle.

## Enquiry API integration

The form submits `multipart/form-data` using `POST` to `VITE_ENQUIRY_API_URL`. Configure this variable with the publicly reachable endpoint (for example, `/api/enquiries`) only after the backend is deployed. The endpoint must accept the named form fields, including the optional `referenceImage` upload, and return a `2xx` response only when it has accepted the enquiry.

Until `VITE_ENQUIRY_API_URL` is configured, the form displays an integration notice and never reports a submission as successful. Network failures and non-`2xx` responses are shown as errors. No enquiry information is stored in this static frontend.

The API endpoint, its deployment, spam protection, validation, secure file handling, data retention, and privacy practices are not included in this repository and must be implemented and reviewed before accepting live enquiries.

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
