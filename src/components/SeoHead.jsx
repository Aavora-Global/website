import { useEffect } from "react";
import {
  buildSeoGraph,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "../data/seoConfig";

function setMeta(attr, key, value) {
  if (!value) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function removeMeta(attr, key) {
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

export default function SeoHead({
  title,
  description,
  shareDescription,
  keywords = "",
  path = "/",
  image = DEFAULT_OG_IMAGE,
  breadcrumbs = null,
  jsonLd = null,
  noindex = false,
}) {
  useEffect(() => {
    const cleanTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${cleanPath === "/" ? "/" : cleanPath}`;
    const resolvedImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;
    const socialDesc = shareDescription || description;

    document.title = cleanTitle;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    if (keywords) setMeta("name", "keywords", keywords);
    else removeMeta("name", "keywords");

    // Open Graph (WhatsApp, LinkedIn, Facebook)
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:type", cleanPath.startsWith("/catalogue/") ? "product" : "website");
    setMeta("property", "og:title", cleanTitle);
    setMeta("property", "og:description", socialDesc);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", resolvedImage);
    setMeta("property", "og:locale", "en_US");

    // Twitter / X Card
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", cleanTitle);
    setMeta("name", "twitter:description", socialDesc);
    setMeta("name", "twitter:image", resolvedImage);

    // Canonical Link
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Optional Google Search Console verification if configured via Vite env
    const gscToken = import.meta.env.VITE_GSC_VERIFICATION?.trim();
    if (gscToken) {
      setMeta("name", "google-site-verification", gscToken);
    }

    // Optional Google Analytics 4 initialization if configured via Vite env
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
    if (gaId && !window.__aavoraGaLoaded) {
      window.__aavoraGaLoaded = true;
      const gaScript = document.createElement("script");
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(gaScript);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", gaId, { page_path: cleanPath });
    } else if (gaId && typeof window.gtag === "function") {
      window.gtag("config", gaId, { page_path: cleanPath });
    }

    // Structured Data Graph
    const autoBreadcrumbs = breadcrumbs || [
      { name: "Home", path: "/" },
      ...(cleanPath !== "/" ? [{ name: cleanTitle.replace(` | ${SITE_NAME}`, ""), path: cleanPath }] : []),
    ];
    const extras = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
    const payload = buildSeoGraph({ breadcrumbs: autoBreadcrumbs, extraSchemas: extras });

    const scriptId = "aavora-structured-data";
    let ldScript = document.getElementById(scriptId);
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.id = scriptId;
      ldScript.type = "application/ld+json";
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(payload);
  }, [title, description, shareDescription, keywords, path, image, breadcrumbs, jsonLd, noindex]);

  return null;
}
