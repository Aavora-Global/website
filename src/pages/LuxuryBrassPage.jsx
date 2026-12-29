import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, MessageCircle, Plus, Sparkles } from "lucide-react";
import SeoHead from "../components/SeoHead";
import ExportEnquiryForm from "../components/ExportEnquiryForm";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import { BRASS_STATUES_CATALOG, LUXURY_FURNITURE_CATEGORIES } from "../data/brassCatalog";

export default function LuxuryBrassPage() {
  const [selectedItems, setSelectedItems] = useState([]);
  const quoteRef = useRef(null);

  function addItem(label) {
    setSelectedItems((prev) => (prev.includes(label) ? prev : [...prev, label]));
    quoteRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleItem(label) {
    setSelectedItems((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  }

  return (
    <div className="luxury-division-wrap">
      <SeoHead
        title="Aavora Luxury — Brass Statues (₹1,600/kg) & Handcrafted Furniture"
        description="Handcrafted Indian brass Buddha, Nataraja, Ganesha, sculptures and brass decor priced from ₹1,600/kg alongside solid wood dining, coffee and console furniture."
        path="/luxury/brass"
      />

      {/* Dark Charcoal & Gold Gallery Banner */}
      <section className="lux-hero">
        <div className="lux-hero-grid">
          <div className="lux-hero-copy">
            <p className="lux-eyebrow">AAVORA LUXURY · ARTISANAL BRASS &amp; TIMBER ATELIERS</p>
            <h1>Handcrafted Brass Statues &amp; Architectural Furniture.</h1>
            <p className="lux-hero-lead">
              Curated for international galleries, luxury hotels, interior designers, and
              furniture wholesalers. Hand-cast sacred sculptures and decorative brasswork
              alongside Jodhpur heirloom wood and stone-inlay furniture.
            </p>
            <div className="inline-actions" style={{ marginTop: "24px" }}>
              <a className="button lux-btn-gold" href="#luxury-quotation">
                <span>Request Luxury Quotation</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                className="button lux-btn-outline"
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  "Hello Aavora Global (Aavora Luxury), I would like to enquire about handcrafted brass statues (₹1,600/kg) and luxury furniture.",
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp Luxury Desk</span>
              </a>
            </div>
          </div>

          <div className="lux-hero-visual">
            <img
              src="/images/luxury/luxury-entry-hero.webp"
              alt="Aavora Luxury gallery featuring handcrafted brass statues and dark solid timber furniture"
            />
          </div>
        </div>
      </section>

      {/* Part 1: Brass Statues & Sculptures (₹1,600/kg) */}
      <section className="lux-section" aria-labelledby="brass-collection-heading">
        <div className="lux-section-head">
          <div>
            <p className="lux-eyebrow">HERITAGE METALWORK · INDICATIVE RATE ₹1,600 / KG</p>
            <h2 id="brass-collection-heading">Brass Statues &amp; Decorative Craft</h2>
          </div>
          <p className="lux-section-intro">
            Indicative brass craft rate: <strong>₹1,600 / kg</strong> subject to casting height,
            surface patina, hollow vs. solid weight, and export crating.
          </p>
        </div>

        <div className="lux-grid">
          {BRASS_STATUES_CATALOG.map((item) => {
            const label = `${item.name} (${item.priceLabel})`;
            const isSelected = selectedItems.includes(label);
            return (
              <article className="lux-card" key={item.id}>
                <div className="lux-card-media">
                  <img src={item.image} alt={`${item.name} handcrafted brass India`} loading="lazy" />
                  <span className="lux-price-pill">{item.priceLabel}</span>
                </div>
                <div className="lux-card-body">
                  <div className="lux-card-meta">
                    <span>{item.group}</span>
                    <span>{item.aavoraRef}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p className="lux-card-desc">{item.description}</p>
                  <dl className="lux-specs">
                    <div>
                      <dt>Material</dt>
                      <dd>{item.material}</dd>
                    </div>
                    <div>
                      <dt>Finish</dt>
                      <dd>{item.finish}</dd>
                    </div>
                    <div>
                      <dt>Indicative Rate</dt>
                      <dd>{item.priceLabel}</dd>
                    </div>
                  </dl>
                  <div className="lux-card-actions">
                    <button
                      type="button"
                      className={`lux-btn-toggle${isSelected ? " is-selected" : ""}`}
                      onClick={() => toggleItem(label)}
                    >
                      {isSelected ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                      <span>{isSelected ? "Added" : "Add to Quote"}</span>
                    </button>
                    <button
                      type="button"
                      className="lux-btn-quote"
                      onClick={() => addItem(label)}
                    >
                      <span>Request Quotation</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Part 2: Handcrafted Wooden & Custom Furniture (Request a quotation) */}
      <section className="lux-section lux-section-wood" aria-labelledby="wood-collection-heading">
        <div className="lux-section-head">
          <div>
            <p className="lux-eyebrow">ARCHITECTURAL TIMBER &amp; INLAY FURNITURE</p>
            <h2 id="wood-collection-heading">Wooden &amp; Custom Furniture Collections</h2>
          </div>
          <p className="lux-section-intro">
            Pricing for dining tables, coffee tables, consoles, cabinets, beds, chairs, and custom
            commissions is prepared individually per size, material, and destination.
          </p>
        </div>

        <div className="lux-wood-grid">
          {LUXURY_FURNITURE_CATEGORIES.map((cat) => (
            <article className="lux-card lux-card-compact" key={cat.id}>
              <Link to={cat.to} className="lux-card-media">
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <span className="lux-price-pill">Request a quotation</span>
              </Link>
              <div className="lux-card-body">
                <h3>
                  <Link to={cat.to}>{cat.name}</Link>
                </h3>
                <p className="lux-card-desc">{cat.summary}</p>
                <div className="lux-card-actions">
                  <Link to={cat.to} className="lux-btn-toggle">
                    <span>Explore Designs</span>
                  </Link>
                  <button
                    type="button"
                    className="lux-btn-quote"
                    onClick={() => addItem(`${cat.name} (Furniture)`)}
                  >
                    <span>Request Quotation</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Multi-Product Quotation Desk */}
      <section id="luxury-quotation" ref={quoteRef} className="lux-quote-section">
        <div className="ess-quote-grid">
          <div className="lux-quote-intro">
            <p className="lux-eyebrow">
              <Sparkles size={13} style={{ display: "inline", marginRight: "6px" }} aria-hidden="true" />
              AAVORA LUXURY TRADE DESK
            </p>
            <h2>Request Brass &amp; Furniture Quotation</h2>
            <p>
              Add brass statues or furniture collections above to enquire about multiple pieces in
              one brief. Weight rates (₹1,600/kg for brass statues) and bespoke furniture quotations
              are confirmed against order quantity, patina/finish, and ISPM-15 export crating.
            </p>
          </div>

          <div className="lux-quote-card">
            <ExportEnquiryForm
              divisionMode="luxury"
              initialSelectedProducts={selectedItems}
              onProductsChange={setSelectedItems}
              onClearSelectedProducts={() => setSelectedItems([])}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
