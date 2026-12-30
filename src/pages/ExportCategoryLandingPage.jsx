import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, Download, HelpCircle, MessageCircle } from "lucide-react";
import SeoHead from "../components/SeoHead";
import ExportEnquiryForm from "../components/ExportEnquiryForm";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import { EXPORT_LANDING_PAGES } from "../data/seoContent";
import { SITE_URL, buildFaqSchema } from "../data/seoConfig";

export default function ExportCategoryLandingPage({ routePath }) {
  const cfg = EXPORT_LANDING_PAGES[routePath];
  if (!cfg) return null;

  const isEssentials = cfg.division === "essentials";
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: isEssentials ? "Aavora Essentials" : "Aavora Luxury", path: isEssentials ? "/essentials" : "/luxury/brass" },
    { name: cfg.h1.split(":")[0], path: cfg.path },
  ];

  const pageSchemas = [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}${cfg.path}#collection`,
      name: cfg.h1,
      description: cfg.description,
      url: `${SITE_URL}${cfg.path}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    buildFaqSchema(cfg.faqs),
  ];

  return (
    <div className={isEssentials ? "essentials-division-wrap" : "luxury-division-wrap"}>
      <SeoHead
        title={cfg.title}
        description={cfg.description}
        keywords={cfg.keywords}
        path={cfg.path}
        image={cfg.heroImage}
        breadcrumbs={breadcrumbs}
        jsonLd={pageSchemas}
      />

      {/* Breadcrumb Navigation matching JSON-LD */}
      <nav
        className={`seo-breadcrumb-bar ${isEssentials ? "is-ess" : "is-lux"}`}
        aria-label="Breadcrumb"
      >
        <div className="seo-breadcrumb-inner">
          <Link to="/">Home</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link to={isEssentials ? "/essentials" : "/luxury/brass"}>
            {isEssentials ? "Aavora Essentials" : "Aavora Luxury"}
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page">{cfg.title.split("|")[0].trim()}</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`seo-hub-hero ${isEssentials ? "is-ess" : "is-lux"}`}>
        <div className="seo-hub-hero-grid">
          <div className="seo-hub-hero-copy">
            <p className="seo-hub-kicker">{cfg.eyebrow}</p>
            <h1>{cfg.h1}</h1>
            <p className="seo-hub-intro">{cfg.intro}</p>
            <div className="seo-hub-actions">
              <Link
                className={`button ${isEssentials ? "button-essentials" : "button-gold-solid"}`}
                to={cfg.ctaPrimaryTo}
              >
                <span>{cfg.ctaPrimaryLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                className={`button ${isEssentials ? "button-essentials-outline" : "button-light-outline"}`}
                href={cfg.pdfUrl}
                download
              >
                <Download size={15} aria-hidden="true" />
                <span>{cfg.pdfLabel}</span>
              </a>
              <a
                className="button button-whatsapp-inline"
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  `Hello Aavora Global, I'd like export information on: ${cfg.title.split("|")[0].trim()}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
          <div className="seo-hub-hero-media">
            <img src={cfg.heroImage} alt={cfg.heroAlt} fetchPriority="high" />
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className={`section-pad seo-hub-highlights ${isEssentials ? "is-ess" : "is-lux"}`}>
        <div className="seo-hub-container">
          <div className="seo-section-head">
            <p className="eyebrow">SOURCING CAPABILITIES</p>
            <h2>Built for International B2B Procurement</h2>
          </div>
          <div className="seo-4col-grid">
            {cfg.highlights.map((h) => (
              <article key={h.title} className="seo-highlight-card">
                <Check size={16} className="seo-highlight-icon" aria-hidden="true" />
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase Grid */}
      <section className="section-pad seo-hub-gallery">
        <div className="seo-hub-container">
          <div className="seo-section-head">
            <p className="eyebrow">FEATURED EXPORT LINES</p>
            <h2>Verified Product Visuals &amp; Categories</h2>
          </div>
          <div className="seo-gallery-grid">
            {cfg.gallery.map((g) => (
              <article key={g.name} className={`seo-gallery-card ${isEssentials ? "is-ess" : "is-lux"}`}>
                <div className="seo-gallery-media">
                  <img src={g.image} alt={g.alt} loading="lazy" />
                  <span className="seo-gallery-badge">{g.category}</span>
                </div>
                <div className="seo-gallery-body">
                  <h3>{g.name}</h3>
                  <Link className="text-link" to={g.link}>
                    Explore Category <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Export Spec Matrix & Internal Links */}
      <section className="section-pad seo-hub-specs">
        <div className="seo-hub-container seo-specs-layout">
          <div>
            <p className="eyebrow">EXPORT LOGISTICS &amp; TERMS</p>
            <h2>Commercial Alignment &amp; Packing Standards</h2>
            <table className="seo-specs-table">
              <tbody>
                {cfg.exportSpecs.map(([k, v]) => (
                  <tr key={k}>
                    <th>{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="seo-related-box" aria-label="Related export resources">
            <p className="eyebrow">CONNECTED COLLECTIONS &amp; GUIDES</p>
            <h3>Continue Exploring</h3>
            <ul className="seo-related-list">
              {cfg.relatedLinks.map((lnk) => (
                <li key={lnk.to}>
                  <Link to={lnk.to}>
                    <span>{lnk.label}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-pad seo-hub-faq">
        <div className="seo-hub-container">
          <div className="seo-section-head">
            <p className="eyebrow">BUYER QUESTIONS</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="seo-faq-grid">
            {cfg.faqs.map((faq) => (
              <article key={faq.question} className="seo-faq-item">
                <h3>
                  <HelpCircle size={16} aria-hidden="true" />
                  <span>{faq.question}</span>
                </h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Export Enquiry Form */}
      <section id="category-enquiry" className={`section-pad ${isEssentials ? "ess-enquiry-section" : "lux-enquiry-section"}`}>
        <div className="ess-enquiry-grid">
          <div className="ess-enquiry-copy">
            <p className={isEssentials ? "ess-eyebrow" : "lux-eyebrow"}>DIRECT QUOTATION DESK</p>
            <h2>Request an Export Quotation</h2>
            <p>
              Share your target products, preferred finish or grade, required volume, packing preference, and destination port. Our Jodhpur trade desk responds with verified availability and terms.
            </p>
          </div>
          <ExportEnquiryForm
            division={isEssentials ? "essentials" : "luxury"}
            selectedProducts={[]}
          />
        </div>
      </section>
    </div>
  );
}
