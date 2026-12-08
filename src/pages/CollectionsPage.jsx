import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { activeProducts, CATALOGUE_CATEGORIES } from "../data/catalogue";
import { STRATEGIC_COLLECTIONS } from "../data/strategicCollections";

const DOWNLOADABLE_EDITIONS = [
  {
    title: "Bone Inlay & Mother of Pearl Collection",
    audience: "For UAE Retailers, Interior Designers & Boutiques",
    href: "/catalogues/aavora-bone-inlay-mother-of-pearl-collection.pdf",
  },
  {
    title: "Designer Trade Collection",
    audience: "For Designers, Architects & Project Procurement",
    href: "/catalogues/aavora-designer-trade-collection.pdf",
  },
  {
    title: "Saudi Arabia Statement Pieces",
    audience: "Statement Consoles, Mirrors, Decor & Saudi Tables",
    href: "/catalogues/aavora-saudi-statement-pieces.pdf",
  },
];

export default function CollectionsPage() {
  return (
    <>
      <SeoHead
        title="Furniture & Craft Collections"
        description="Explore Aavora Global's curated collections: Bone Inlay, Mother of Pearl, Statement Handicrafts, Designer Furniture Sourcing, and eight specialized interior categories."
        path="/collections"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">Curated Sourcing Portfolios</p>
          <h1>Collections by Craft &amp; Space</h1>
          <p>
            Discover focused craft collections across bone inlay, mother of pearl,
            one-off statement handicrafts, and solid-timber designer furniture sourced
            across India.
          </p>
        </div>
      </section>

      <section className="section-pad-compact" style={{ background: "var(--surface)", borderBottom: "1px solid rgba(36, 35, 31, 0.08)" }}>
        <div className="section-heading" style={{ marginBottom: "28px" }}>
          <div>
            <p className="eyebrow">FEATURED TRADE COLLECTIONS</p>
            <h2>Core Artisanal &amp; Designer Collections</h2>
          </div>
          <Link className="text-link" to="/designers">
            For Designers &amp; Trade <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="strategic-grid-4">
          {STRATEGIC_COLLECTIONS.map((col) => (
            <article className="editorial-info-card strategic-col-card" key={col.slug}>
              <Link to={col.path} className="strategic-col-thumb">
                <img src={col.heroImage} alt={col.title} loading="lazy" />
                <span className="editorial-card-num" style={{ position: "absolute", top: "10px", left: "10px", background: "rgba(247,245,240,0.92)", padding: "3px 8px", margin: 0 }}>{col.number}</span>
              </Link>
              <h3>
                <Link to={col.path}>{col.title}</Link>
              </h3>
              <p>{col.summary}</p>
              <div style={{ marginTop: "14px" }}>
                <Link className="text-link" to={col.path}>
                  Explore Collection <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="catalogue-downloads-strip">
          <p className="eyebrow" style={{ marginBottom: "14px" }}>DOWNLOADABLE PDF CATALOGUES</p>
          <div className="saudi-compliance-grid">
            {DOWNLOADABLE_EDITIONS.map((ed) => (
              <a key={ed.href} href={ed.href} download className="editorial-info-card download-card-link">
                <h3>{ed.title}</h3>
                <p style={{ marginBottom: "14px" }}>{ed.audience}</p>
                <span className="text-link">
                  Download PDF <Download size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-heading" style={{ marginBottom: "34px" }}>
          <div>
            <p className="eyebrow">ROOM-BY-ROOM INVENTORY</p>
            <h2>Explore All Categories</h2>
          </div>
          <Link className="text-link" to="/saudi-tables">
            Saudi Table Collection <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="collection-grid">
          {CATALOGUE_CATEGORIES.map((cat) => {
            const count = activeProducts.filter((p) => p.category === cat.name).length;
            return (
              <article className="collection-card" key={cat.slug}>
                <Link
                  className="collection-image-wrap"
                  to={`/catalogue?category=${encodeURIComponent(cat.name)}`}
                  aria-label={`Browse ${cat.name}`}
                >
                  <img src={cat.image} alt={`${cat.name} collection`} loading="lazy" />
                  <span className="collection-number">{cat.number}</span>
                  <span className="collection-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
                <div className="collection-info">
                  <div className="collection-title-line">
                    <h3>
                      <Link to={`/catalogue?category=${encodeURIComponent(cat.name)}`}>
                        {cat.name}
                      </Link>
                    </h3>
                    <span className="collection-count-badge">{count} pieces</span>
                  </div>
                  <p>{cat.description}</p>
                  <span className="collection-pieces">{cat.pieces}</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="collections-bottom-cta">
          <Link className="button button-dark" to="/catalogue">
            Open Full Digital Catalogue <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
