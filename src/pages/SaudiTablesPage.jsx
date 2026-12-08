import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Compass,
  Download,
  Eye,
  FileCheck2,
  MessageCircle,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import ConsultationWizard from "../components/ConsultationWizard";
import SaudiTableModal from "../components/SaudiTableModal";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import saudiTablesData from "../data/saudiTables.json";

const PDF_CATALOGUE_URL = "/catalogues/aavora-saudi-table-collection.pdf";
const HERO_TABLE_IMG = "/images/saudi-tables/tisbury-8-seater-dining-table/01.webp";

const TABLE_CATEGORIES = [
  "All Tables",
  "Dining Tables",
  "Coffee Tables",
  "Console Tables",
  "Side & End Tables",
  "Nesting Tables",
  "Accent Tables",
  "Study & Office Tables",
  "Bedside Tables",
];

const HOSPITALITY_APPLICATIONS = [
  {
    title: "Private Villas & Majlis Settings",
    text: "Generous rectangular and square centre tables, 8-seater timber dining designs, and dual-pedestal foyer consoles evaluated for spacious family reception zones.",
  },
  {
    title: "Hotel Guest Rooms & Serviced Suites",
    text: "Solid walnut, Sheesham, matte-black, and inlaid bedside tables paired with writing desks and compact round end tables for suite layouts.",
  },
  {
    title: "Hotel Lobbies, Restaurants & Lounges",
    text: "Marble-framed dining tables, carved brass oak coffee tables, and statement inlay pieces curated for hospitality procurement review.",
  },
  {
    title: "Commercial Offices & Design Studios",
    text: "Executive study desks, boardroom-scale timber tops, and coordinated side tables discussed per project drawing and finish brief.",
  },
];

const EXPORT_READINESS_POINTS = [
  {
    title: "HS 9403 Classification & Customs Verification",
    text: "Furniture imports under Chapter 94 (HS Heading 9403) are verified per model and material composition with your Saudi customs broker against ZATCA requirements before commercial dispatch.",
  },
  {
    title: "SASO & SABER Conformity Readiness",
    text: "Where regulated under Saudi conformity programs, PCoC (Product Certificate of Conformity) and shipment SCoC documentation are initiated by the importer on SABER and supported with supplier material declarations as required.",
  },
  {
    title: "Packaging, Origin Marking & ISPM-15 Wood Compliance",
    text: "Country-of-origin labeling, carton protection, and heat-treated ISPM-15 stamped solid-wood crating or pallets where applicable are aligned with buyers prior to production booking.",
  },
];

export default function SaudiTablesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Tables");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalProduct, setModalProduct] = useState(null);
  const [enquiryProduct, setEnquiryProduct] = useState(null);
  const enquirySectionRef = useRef(null);

  const categoryCounts = useMemo(() => {
    const map = { "All Tables": saudiTablesData.length };
    for (const item of saudiTablesData) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredTables = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return saudiTablesData.filter((item) => {
      if (selectedCategory !== "All Tables" && item.category !== selectedCategory) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.category} ${item.shape} ${item.material} ${item.finish} ${item.application} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  function jumpToEnquiryWithProduct(product) {
    setModalProduct(null);
    setEnquiryProduct(product);
    window.setTimeout(() => {
      enquirySectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  const saudiJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Aavora Global — Saudi Arabia Table Collection",
    description:
      "Curated dining, coffee, console, side, nesting, accent, study and bedside tables sourced from India for Saudi Arabian residential, hospitality and commercial projects.",
    url: "https://aavoraglobal.in/saudi-tables",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: saudiTablesData.length,
      itemListElement: saudiTablesData.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        image: `https://aavoraglobal.in${item.images[0]}`,
      })),
    },
  };

  return (
    <>
      <SeoHead
        title="Saudi Arabia Table Collection — Furniture Tables Supplier India"
        description="Explore Aavora Global's Saudi Table Collection: source-verified dining tables, coffee tables, console tables, nesting tables, study desks and bedside tables sourced from India for wholesale, villas and hospitality projects in Saudi Arabia."
        path="/saudi-tables"
        image={HERO_TABLE_IMG}
        jsonLd={saudiJsonLd}
      />

      {/* Editorial Hero */}
      <section className="saudi-hero section-pad-compact">
        <div className="saudi-hero-grid">
          <div className="saudi-hero-copy">
            <p className="eyebrow">AAVORA GLOBAL · SAUDI ARABIA TABLE COLLECTION</p>
            <p className="arabic-eyebrow" lang="ar" dir="rtl">
              مجموعة الطاولات المختارة · المملكة العربية السعودية
            </p>
            <h1>Tables Crafted to Shape the Space</h1>
            <p className="saudi-hero-lead">
              Explore {saudiTablesData.length} curated dining, coffee, console, side,
              nesting, study, and bedside tables sourced through India&apos;s furniture
              network for Saudi residential interiors, majlis lounges, hotels, restaurants,
              and commercial projects.
            </p>
            <div className="inline-actions">
              <a className="button button-forest" href="#saudi-collection-grid">
                Explore Collection <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                className="button button-dark"
                href={PDF_CATALOGUE_URL}
                download="Aavora-Global-Saudi-Table-Collection.pdf"
              >
                Download Catalogue (PDF) <Download size={15} aria-hidden="true" />
              </a>
              <a
                className="button button-forest-outline"
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  "Hello Aavora Global, I would like information on the Saudi Arabia Table Collection.",
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp Trade Desk
              </a>
            </div>
          </div>

          <div className="saudi-hero-visual">
            <img
              src={HERO_TABLE_IMG}
              alt="Tisbury architectural solid wood dining table from India sourced by Aavora Global"
              fetchPriority="high"
            />
            <div className="saudi-hero-caption">
              <span>28 Source-Verified Table Designs</span>
              <span>Solid Timber · Bone &amp; MOP Inlay · Marble</span>
            </div>
          </div>
        </div>
      </section>

      {/* Market & Hospitality Positioning Strip */}
      <section className="saudi-applications section-pad-compact" aria-labelledby="saudi-apps-heading">
        <div className="section-heading" style={{ marginBottom: "28px" }}>
          <div>
            <p className="eyebrow">Built for Project Evaluation</p>
            <h2 id="saudi-apps-heading">Curated for Saudi Residential &amp; Hospitality Interiors</h2>
          </div>
          <p className="section-intro">
            Each design is presented with verified source dimensions and materials so
            importers, contractors, and interior teams can assess fit before requesting custom quotations.
          </p>
        </div>

        <div className="editorial-cards-grid">
          {HOSPITALITY_APPLICATIONS.map((app, i) => (
            <article className="editorial-info-card" key={app.title}>
              <span className="editorial-card-num">0{i + 1}</span>
              <h3>{app.title}</h3>
              <p>{app.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Filterable Product Collection */}
      <section
        id="saudi-collection-grid"
        className="catalogue-workspace section-pad-compact"
        aria-labelledby="saudi-grid-heading"
      >
        <div className="section-heading" style={{ marginBottom: "28px" }}>
          <div>
            <p className="eyebrow">Curated Inventory</p>
            <h2 id="saudi-grid-heading">Browse Tables by Category</h2>
          </div>
          <a
            className="text-link"
            href={PDF_CATALOGUE_URL}
            target="_blank"
            rel="noreferrer"
          >
            Open Full 2026–2027 PDF Edition <Download size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="catalogue-toolbar">
          <div className="toolbar-top">
            <div className="search-wrap">
              <Search size={16} className="search-icon" aria-hidden="true" />
              <label htmlFor="saudi-table-search" className="sr-only">
                Search tables by name, wood species, inlay, or size
              </label>
              <input
                id="saudi-table-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search table name, material (Mango Wood, Oak, Sheesham, Bone Inlay, Marble)…"
              />
            </div>

            <div className="toolbar-controls">
              <span className="control-group" style={{ fontSize: "11px" }}>
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span>{filteredTables.length} of {saudiTablesData.length} tables</span>
              </span>
            </div>
          </div>

          <div className="category-pills" role="tablist" aria-label="Saudi table categories">
            {TABLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`cat-pill${selectedCategory === cat ? " is-active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} ({categoryCounts[cat] || 0})
              </button>
            ))}
          </div>

          {(selectedCategory !== "All Tables" || searchQuery.trim()) && (
            <div className="toolbar-status-row">
              <p className="product-count">
                Active filter: <strong>{selectedCategory}</strong>
              </p>
              <button
                type="button"
                className="clear-filters-btn"
                onClick={() => {
                  setSelectedCategory("All Tables");
                  setSearchQuery("");
                }}
              >
                <X size={13} aria-hidden="true" /> Reset filters
              </button>
            </div>
          )}
        </div>

        {filteredTables.length > 0 ? (
          <div className="products-grid saudi-products-grid">
            {filteredTables.map((item) => (
              <article className="product-card" key={item.id}>
                <button
                  type="button"
                  className="product-card-media saudi-card-media-btn"
                  onClick={() => setModalProduct(item)}
                  aria-label={`Inspect details for ${item.name}`}
                >
                  <img
                    src={item.images[0]}
                    alt={`${item.name} — ${item.category} (${item.material})`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="product-card-badge">{item.category}</span>
                </button>

                <div className="product-card-body">
                  <div className="product-card-meta">
                    <span>{item.shape}</span>
                    <span className="product-source-tag">India Sourcing</span>
                  </div>

                  <h3 className="product-card-title">
                    <button
                      type="button"
                      className="saudi-title-btn"
                      onClick={() => setModalProduct(item)}
                    >
                      {item.name}
                    </button>
                  </h3>

                  <p className="product-card-material">
                    <strong>Material:</strong> {item.material}
                  </p>
                  <p className="product-card-material">
                    <strong>Size:</strong> {item.dimensions}
                  </p>
                  <p className="product-card-desc">{item.description}</p>

                  <div className="product-card-actions">
                    <button
                      type="button"
                      className="card-btn-secondary"
                      onClick={() => setModalProduct(item)}
                    >
                      <Eye size={13} aria-hidden="true" /> View Details
                    </button>
                    <button
                      type="button"
                      className="card-btn-primary"
                      onClick={() => jumpToEnquiryWithProduct(item)}
                    >
                      Request Quote <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-catalogue-state">
            <h2>No tables match your current search</h2>
            <p>
              Clear filters to browse all {saudiTablesData.length} tables, or share custom
              dimensions and project drawings below.
            </p>
            <button
              type="button"
              className="button button-dark"
              onClick={() => {
                setSelectedCategory("All Tables");
                setSearchQuery("");
              }}
            >
              Show All Tables
            </button>
          </div>
        )}
      </section>

      {/* Custom Sourcing & Export Compliance Reference */}
      <section className="timeline-section section-pad-compact" aria-labelledby="saudi-export-heading">
        <div className="section-heading" style={{ marginBottom: "28px" }}>
          <div>
            <p className="eyebrow">Trade &amp; Regulatory Readiness</p>
            <h2 id="saudi-export-heading">Export Documentation &amp; Custom Coordination</h2>
          </div>
          <Link className="text-link" to="/sourcing-solutions">
            Our Sourcing Process <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="saudi-compliance-grid">
          {EXPORT_READINESS_POINTS.map((pt) => (
            <article className="editorial-info-card" key={pt.title}>
              <div className="contact-detail-icon" style={{ marginBottom: "14px" }} aria-hidden="true">
                <FileCheck2 size={16} />
              </div>
              <h3>{pt.title}</h3>
              <p>{pt.text}</p>
            </article>
          ))}
        </div>

        <div className="saudi-compliance-note">
          <Compass size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
          <p>
            <strong>Transparency Notice:</strong> Custom sizes, finishes, container loads
            (20ft / 40ft), and packaging specifications are discussed subject to supplier
            feasibility. Applicability of SASO / SABER conformity certificates and current
            ZATCA tariff classifications is confirmed per HS code with your Saudi customs
            representative before shipment rather than pre-claimed across all items.
          </p>
        </div>
      </section>

      {/* Dedicated Saudi Buyer Quotation Form */}
      <section
        id="saudi-enquiry-form"
        ref={enquirySectionRef}
        className="contact-section section-pad"
        aria-labelledby="saudi-enquiry-heading"
      >
        <div className="contact-intro">
          <p className="eyebrow">Saudi Buyers &amp; Project Desks</p>
          <p className="arabic-eyebrow" lang="ar" dir="rtl">
            اطلب عرض أسعار لمجموعة طاولات السعودية
          </p>
          <h2 id="saudi-enquiry-heading">Request a Saudi Tables Quotation</h2>
          <p>
            Share your shortlisted designs, Saudi destination city or port (Riyadh,
            Jeddah, Dammam), target quantities, and material notes. Our trade desk in
            Jodhpur will respond with tailored sourcing options.
          </p>

          <div className="contact-details-stack" style={{ marginTop: "20px" }}>
            <div className="contact-detail-row">
              <Building2 size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Sourcing Hub</strong>
                <span>Aavora Global · Jodhpur, Rajasthan, India</span>
              </div>
            </div>
            <div className="contact-detail-row">
              <Download size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Downloadable Brochure</strong>
                <a href={PDF_CATALOGUE_URL} download="Aavora-Global-Saudi-Table-Collection.pdf">
                  Saudi Arabia Table Collection PDF (2026–2027)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {enquiryProduct ? (
            <p className="eyebrow" style={{ marginBottom: "14px" }}>
              Selected Design: {enquiryProduct.name} ({enquiryProduct.aavoraRef || enquiryProduct.id.toUpperCase()})
            </p>
          ) : null}
          <ConsultationWizard
            key={enquiryProduct ? enquiryProduct.id : "saudi-tables-default"}
            defaultPaths={["project", "collection"]}
            defaultProduct={
              enquiryProduct
                ? `${enquiryProduct.name} (${enquiryProduct.aavoraRef || enquiryProduct.id.toUpperCase()})`
                : ""
            }
            formContext="Saudi Arabia Table Collection"
          />
        </div>
      </section>

      <SaudiTableModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onRequestQuotation={jumpToEnquiryWithProduct}
      />
    </>
  );
}
