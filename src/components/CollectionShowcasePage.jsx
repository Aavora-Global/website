import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Download, Eye, MessageCircle, Search, X } from "lucide-react";
import SeoHead from "./SeoHead";
import { WHATSAPP_BASE_URL } from "./EnquiryForm";
import { getStrategicCollectionProducts } from "../data/strategicCollections";
import SaudiTableModal from "./SaudiTableModal";

const SINGLE_PIECE_ACTIONS = [
  "Request price",
  "Request availability",
  "Request custom finish",
  "Request dimensions",
  "Request shipping estimate",
  "Request a similar design",
];

export default function CollectionShowcasePage({
  collectionSlug,
  eyebrow,
  title,
  seoTitle,
  seoDescription,
  lead,
  craftNote,
  complianceNote,
  pdfUrl,
  pdfLabel = "Download Collection PDF",
  defaultInterest = "Bone inlay",
  showSinglePieceActions = false,
}) {
  const navigate = useNavigate();
  const products = useMemo(() => getStrategicCollectionProducts(collectionSlug), [collectionSlug]);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [modalProduct, setModalProduct] = useState(null);

  const subCategories = useMemo(() => {
    const counts = { All: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return Object.entries(counts)
      .sort((a, b) => (a[0] === "All" ? -1 : b[1] - a[1]))
      .slice(0, 9);
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCat !== "All" && p.category !== selectedCat) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.material} ${p.finish} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, selectedCat, search]);

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={`/collections/${collectionSlug}`}
        image={products[0]?.images?.[0]}
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{lead}</p>
          <div className="inline-actions">
            <Link
              className="button button-forest"
              to={`/request-a-quote?interest=${encodeURIComponent(defaultInterest)}`}
            >
              Request Trade Quote <ArrowRight size={15} aria-hidden="true" />
            </Link>
            {pdfUrl && (
              <a className="button button-dark" href={pdfUrl} download>
                {pdfLabel} <Download size={15} aria-hidden="true" />
              </a>
            )}
            <a
              className="button button-forest-outline"
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                `Hello Aavora Global, I am interested in sourcing from the ${title} collection.`,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad-compact" style={{ background: "var(--surface)", borderBottom: "1px solid rgba(36, 35, 31, 0.08)" }}>
        <div className="editorial-cards-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <article className="editorial-info-card">
            <span className="editorial-card-num">CRAFT &amp; MATERIAL</span>
            <h3>{title} Overview</h3>
            <p>{craftNote}</p>
          </article>
          <article className="editorial-info-card">
            <span className="editorial-card-num">SINGLE PIECE &amp; CUSTOM</span>
            <h3>Flexible Order Models</h3>
            <p>
              Available to enquire as single one-off statement pieces, 2–5 piece studio batches,
              or multi-room project packages. No piece is labelled in stock without live supplier confirmation.
            </p>
          </article>
          <article className="editorial-info-card">
            <span className="editorial-card-num">EXPORT &amp; ORIGIN DILIGENCE</span>
            <h3>Verified Documentation</h3>
            <p>{complianceNote}</p>
          </article>
        </div>

        {showSinglePieceActions && (
          <div className="single-piece-bar">
            <span className="eyebrow" style={{ margin: 0 }}>Single-Piece Quick Requests:</span>
            <div className="industry-tags">
              {SINGLE_PIECE_ACTIONS.map((act) => (
                <Link
                  key={act}
                  className="industry-tag-link"
                  to={`/request-a-quote?interest=${encodeURIComponent(defaultInterest)}&kind=${encodeURIComponent(act)}`}
                >
                  {act}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="catalogue-workspace section-pad-compact">
        <div className="catalogue-toolbar">
          <div className="toolbar-top">
            <div className="search-wrap">
              <Search size={16} className="search-icon" aria-hidden="true" />
              <label htmlFor="collection-search" className="sr-only">Search collection</label>
              <input
                id="collection-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search within ${title} (${products.length} verified designs)…`}
              />
            </div>
            {(selectedCat !== "All" || search.trim()) && (
              <button
                type="button"
                className="clear-filters-btn"
                onClick={() => {
                  setSelectedCat("All");
                  setSearch("");
                }}
              >
                <X size={13} aria-hidden="true" /> Reset filters
              </button>
            )}
          </div>

          <div className="category-pills" role="tablist" aria-label={`${title} categories`}>
            {subCategories.map(([cat, count]) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCat === cat}
                className={`cat-pill${selectedCat === cat ? " is-active" : ""}`}
                onClick={() => setSelectedCat(cat)}
              >
                {cat} ({count})
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid saudi-products-grid">
          {filtered.map((item) => (
            <article className="product-card" key={item.slug}>
              <button
                type="button"
                className="product-card-media saudi-card-media-btn"
                onClick={() => setModalProduct(item)}
                aria-label={`View ${item.name}`}
              >
                <img
                  src={item.images?.[0]}
                  alt={`${item.name} — ${item.category} (${item.material || "Craft furniture"})`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="product-card-badge">{item.availabilityStatus}</span>
              </button>

              <div className="product-card-body">
                <div className="product-card-meta">
                  <span>{item.category}</span>
                </div>

                <h3 className="product-card-title">
                  <button type="button" className="saudi-title-btn" onClick={() => setModalProduct(item)}>
                    {item.name}
                  </button>
                </h3>

                {item.material && (
                  <p className="product-card-material">
                    <strong>Material:</strong> {item.material}
                  </p>
                )}
                {item.dimensions && (
                  <p className="product-card-material">
                    <strong>Dimensions:</strong> {item.dimensions}
                  </p>
                )}
                <p className="product-card-desc">{item.description}</p>

                <div className="product-card-actions">
                  <button
                    type="button"
                    className="card-btn-secondary"
                    onClick={() => setModalProduct(item)}
                  >
                    <Eye size={13} aria-hidden="true" /> Details
                  </button>
                  <Link
                    className="card-btn-primary"
                    to={`/request-a-quote?product=${encodeURIComponent(item.name)}&interest=${encodeURIComponent(defaultInterest)}`}
                  >
                    Enquire <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SaudiTableModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onRequestQuotation={(prod) => {
          setModalProduct(null);
          navigate(
            `/request-a-quote?product=${encodeURIComponent(prod.name)}&interest=${encodeURIComponent(defaultInterest)}`,
          );
        }}
      />
    </>
  );
}
