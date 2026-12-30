import { useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Check, Download, Globe2, MessageCircle, Plus, Search, ShieldCheck, Sparkles } from "lucide-react";
import SeoHead from "../components/SeoHead";
import ExportEnquiryForm from "../components/ExportEnquiryForm";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import {
  BRASS_ALL_CATALOG,
  BRASS_BASE_RATE_INR,
  BRASS_BASE_RATE_USD,
  BRASS_CATALOGUE_PDF_URL,
  BRASS_HANDICRAFTS_ALL,
  BRASS_HARDWARE_ALL,
  BRASS_HOME_DECOR_ALL,
  BRASS_HOSPITALITY_ALL,
  BRASS_KITCHENWARE_ALL,
  BRASS_LIGHTING_ALL,
  BRASS_PRICING_DISCLAIMER,
  BRASS_STATUES_ALL,
  LUXURY_FURNITURE_CATEGORIES,
} from "../data/brassCatalog";

const BRASS_GROUPS = [
  { id: "all", label: `All Brass (${BRASS_ALL_CATALOG.length})` },
  { id: "Brass Statues & Religious Sculptures", label: `Statues & Idols (${BRASS_STATUES_ALL.length})` },
  { id: "Brass Home Décor", label: `Home Décor (${BRASS_HOME_DECOR_ALL.length})` },
  { id: "Brass Lighting", label: `Lighting (${BRASS_LIGHTING_ALL.length})` },
  { id: "Brass Kitchenware & Serveware", label: `Kitchenware (${BRASS_KITCHENWARE_ALL.length})` },
  { id: "Hospitality Brass Products", label: `Hospitality (${BRASS_HOSPITALITY_ALL.length})` },
  { id: "Brass Architectural & Hardware", label: `Hardware (${BRASS_HARDWARE_ALL.length})` },
  { id: "Traditional Indian Brass Handicrafts", label: `Handicrafts (${BRASS_HANDICRAFTS_ALL.length})` },
];

export default function LuxuryBrassPage() {
  const [params] = useSearchParams();
  const initialProd = params.get("product") || "";
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState(initialProd ? [initialProd] : []);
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

  const filteredBrass = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BRASS_ALL_CATALOG.filter((item) => {
      const catMatch = selectedCategory === "all" || item.category === selectedCategory;
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.technique.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="luxury-division-wrap">
      <SeoHead
        title="Aavora Luxury — Indian Brass Statues, Home Décor, Lighting, Hardware & Furniture"
        description="Explore 82 commercial Indian brass export lines across statues, home decor, lighting, kitchenware, hospitality brass, architectural hardware, and Dokra craft."
        path="/luxury/brass"
      />

      {/* Dark Charcoal & Gold Gallery Banner */}
      <section className="lux-hero">
        <div className="lux-hero-grid">
          <div className="lux-hero-copy">
            <p className="lux-eyebrow">AAVORA LUXURY · INDIAN BRASS &amp; ARCHITECTURAL EXPORTS</p>
            <h1>Comprehensive Indian Brass Products Export Collection.</h1>
            <p className="lux-hero-lead">
              Sourcing sacred sculptures, heirloom home décor, architectural lighting, bonded
              kitchenware, hospitality suites, builders hardware, and regional Indian brass
              handicrafts for global importers across the USA, UK, UAE, Saudi Arabia, EU,
              Australia, Canada, and Singapore.
            </p>
            <div className="ess-hero-metrics" style={{ borderColor: "rgba(196,158,88,0.28)", marginTop: "20px" }}>
              <div>
                <strong style={{ color: "#e4c78c" }}>{BRASS_ALL_CATALOG.length} Brass Lines</strong>
                <span style={{ color: "rgba(246,242,232,0.72)" }}>Across 7 Commercial Categories</span>
              </div>
              <div>
                <strong style={{ color: "#e4c78c" }}>Eligible Base: {BRASS_BASE_RATE_INR}</strong>
                <span style={{ color: "rgba(246,242,232,0.72)" }}>{BRASS_BASE_RATE_USD}</span>
              </div>
              <div>
                <strong style={{ color: "#e4c78c" }}>Value-Added Craft</strong>
                <span style={{ color: "rgba(246,242,232,0.72)" }}>Custom Quotation Per Spec</span>
              </div>
            </div>

            <div className="inline-actions" style={{ marginTop: "24px" }}>
              <a className="button lux-btn-gold" href="#luxury-quotation">
                <span>Request Brass Quotation</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                className="button lux-btn-outline"
                href={BRASS_CATALOGUE_PDF_URL}
                download="Aavora-Luxury-Indian-Brass-Export-Catalogue.pdf"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Brass Export PDF</span>
              </a>
              <a
                className="button lux-btn-outline"
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  "Hello Aavora Global (Aavora Luxury), I would like to discuss Indian brass statues, decor, lighting, or hardware exports.",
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
              alt="Aavora Luxury gallery featuring handcrafted brass sculptures and dark solid timber furniture"
            />
          </div>
        </div>
      </section>

      {/* Commercial Brass Pricing Clarity Bar */}
      <section className="lux-notice-bar">
        <div className="lux-notice-inner">
          <div className="lux-notice-text">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>
              <strong>Commercial Structure:</strong> {BRASS_PRICING_DISCLAIMER}
            </span>
          </div>
          {selectedItems.length > 0 && (
            <a className="lux-cart-pill" href="#luxury-quotation">
              <span>{selectedItems.length} item(s) in Quote List</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      {/* Interactive Filter Toolbar */}
      <section className="lux-section" aria-labelledby="brass-collection-heading">
        <div className="lux-section-head">
          <div>
            <p className="lux-eyebrow">SEVEN EXPORT CATEGORIES · SEARCH &amp; FILTER</p>
            <h2 id="brass-collection-heading">Indian Brass Export Portfolio ({filteredBrass.length})</h2>
          </div>
          <p className="lux-section-intro">
            Base eligible castings start at <strong>{BRASS_BASE_RATE_INR}</strong> ({BRASS_BASE_RATE_USD});
            chased, plated, wired, culinary-lined, and hardware lines are quoted individually.
          </p>
        </div>

        <div className="lux-toolbar">
          <div className="search-wrap" style={{ flex: "1 1 280px" }}>
            <Search size={16} className="search-icon" aria-hidden="true" />
            <label htmlFor="lux-search" className="sr-only">
              Search brass items
            </label>
            <input
              id="lux-search"
              type="search"
              className="search-input lux-search-input"
              placeholder="Search Buddha, urlis, chandelier, door handle, masala dabba, Dhokra..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="lux-filter-chips" role="tablist" aria-label="Brass export categories">
            {BRASS_GROUPS.map((grp) => (
              <button
                key={grp.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === grp.id}
                className={`lux-filter-chip${selectedCategory === grp.id ? " is-active" : ""}`}
                onClick={() => setSelectedCategory(grp.id)}
              >
                {grp.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lux-grid">
          {filteredBrass.map((item) => {
            const label = `${item.name} (${item.aavoraRef})`;
            const isSelected = selectedItems.includes(label);
            const badgeText = item.priceModel.includes("₹1,600/kg")
              ? "From ₹1,600 / kg"
              : "Quotation-Based";
            return (
              <article className="lux-card" key={item.id}>
                <div className="lux-card-media">
                  <img src={item.image} alt={`${item.name} — Aavora Luxury India`} loading="lazy" />
                  <span className="lux-price-pill">{badgeText}</span>
                </div>
                <div className="lux-card-body">
                  <div className="lux-card-meta">
                    <span>{item.category}</span>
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
                      <dt>Finishes</dt>
                      <dd>{item.finishes}</dd>
                    </div>
                    <div>
                      <dt>Technique</dt>
                      <dd>{item.technique}</dd>
                    </div>
                    <div>
                      <dt>MOQ / Pack</dt>
                      <dd>{item.moq}</dd>
                    </div>
                    <div>
                      <dt>Price Basis</dt>
                      <dd>{item.priceModel}</dd>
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

      {/* Handcrafted Wooden & Custom Furniture (Request a quotation) */}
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
              Select multiple items across statues, lighting, home décor, kitchenware, hospitality,
              hardware, handicrafts, or solid wood furniture. Specify finish tones, dimensions, and
              destination port for itemized FOB/CIF quotation.
            </p>
            <div style={{ marginTop: "18px", padding: "14px", border: "1px solid rgba(196,158,88,0.28)", background: "rgba(255,255,255,0.04)", fontSize: "11.5px", lineHeight: "1.7" }}>
              <Globe2 size={14} style={{ display: "inline", marginRight: "6px", color: "#c49e58" }} aria-hidden="true" />
              <strong>Target Export Markets:</strong> USA · UK · UAE · Saudi Arabia · Germany · France · Netherlands · Australia · Canada · Singapore
            </div>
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
