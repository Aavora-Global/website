import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { activeProducts, CATALOGUE_CATEGORIES } from "../data/catalogue";

export default function CollectionsPage() {
  return (
    <>
      <SeoHead
        title="Furniture Collections"
        description="Explore all eight curated furniture and interior collections from Aavora Global: Hospitality & Bar, Living & Lounge, Dining, Bedroom, Office & Storage, Designer Furniture, Home Décor, and Serveware."
        path="/collections"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">Curated Furniture Assortment</p>
          <h1>Collections by Space &amp; Craft</h1>
          <p>
            Discover eight specialized categories sourced across Indian solid wood,
            rattan, upholstered, and artisan inlay furniture lines.
          </p>
        </div>
      </section>

      <section className="section-pad">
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
