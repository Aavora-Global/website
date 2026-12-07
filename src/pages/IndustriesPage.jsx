import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SeoHead from "../components/SeoHead";

const INDUSTRY_PROFILES = [
  {
    title: "Furniture Retailers & Wholesalers",
    description:
      "Build differentiated showroom and wholesale assortments with solid wood, cane, upholstered, and handcrafted inlay statement pieces.",
    categories: ["Living & Lounge", "Dining & Entertainment", "Bedroom Furniture", "Designer Furniture"],
  },
  {
    title: "Hotels & Resorts",
    description:
      "Source guestroom beds, nightstands, benches, lobby lounge seating, and statement bar cabinetry suited for destination hospitality spaces.",
    categories: ["Hospitality & Bar Furniture", "Bedroom Furniture", "Living & Lounge", "Home Décor & Lighting"],
  },
  {
    title: "Restaurants & Cafés",
    description:
      "Curate dining tables, solid wood and cane-back dining chairs, bar stools, drinks carts, and serving platters for dining and bar concepts.",
    categories: ["Hospitality & Bar Furniture", "Dining & Entertainment", "Serveware & Tabletop"],
  },
  {
    title: "Interior Designers & Architects",
    description:
      "Explore distinctive material stories—bone inlay, mother-of-pearl, carved mango wood, natural rattan, and bouclé—with custom requirement discussions.",
    categories: ["Designer Furniture", "Living & Lounge", "Home Décor & Lighting"],
  },
  {
    title: "Commercial Offices",
    description:
      "Select executive study desks, architectural bookcases, reception consoles, and storage cabinetry for modern workspaces and studios.",
    categories: ["Office & Storage", "Living & Lounge"],
  },
  {
    title: "Residential Developers",
    description:
      "Coordinate multi-room residential packages across living, dining, bedroom, and study spaces aligned to project schedules and briefs.",
    categories: ["Bedroom Furniture", "Living & Lounge", "Dining & Entertainment", "Office & Storage"],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries We Serve"
        description="Furniture sourcing solutions from India tailored for furniture retailers, wholesalers, hotels, restaurants, interior designers, architects, commercial offices, and residential developers."
        path="/industries"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">Global Trade &amp; Project Sectors</p>
          <h1>Industries We Serve</h1>
          <p>
            Every buyer segment requires a different balance of aesthetic character,
            material durability, and assortment flexibility. Explore relevant catalogue
            categories by industry.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="industries-detail-grid">
          {INDUSTRY_PROFILES.map((ind, idx) => (
            <article className="industry-detail-card" key={ind.title}>
              <span className="editorial-card-num">0{idx + 1}</span>
              <h2>{ind.title}</h2>
              <p>{ind.description}</p>
              <div className="industry-cat-links">
                <span className="industry-cat-label">Relevant Collections:</span>
                <div className="industry-tags">
                  {ind.categories.map((cat) => (
                    <Link
                      key={cat}
                      to={`/catalogue?category=${encodeURIComponent(cat)}`}
                      className="industry-tag-link"
                    >
                      {cat} <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="collections-bottom-cta" style={{ marginTop: "52px" }}>
          <Link className="button button-dark" to="/contact">
            Discuss Your Project Requirements <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link className="button button-forest-outline" to="/catalogue">
            Explore Full Catalogue
          </Link>
        </div>
      </section>
    </>
  );
}
