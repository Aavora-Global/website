import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Anchor,
  ArrowRight,
  Check,
  Container,
  Download,
  Leaf,
  MessageCircle,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import ExportEnquiryForm from "../components/ExportEnquiryForm";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import {
  ESSENTIALS_AGRI_PRODUCTS,
  ESSENTIALS_ALL_PRODUCTS,
  ESSENTIALS_CATALOGUE_PDF_URL,
  ESSENTIALS_FRESH_VEGETABLES,
  ESSENTIALS_GROUND_SPICES,
  ESSENTIALS_PRICE_DISCLAIMER,
  ESSENTIALS_WHOLE_SPICES,
} from "../data/essentialsCatalog";

const ESSENTIALS_NAV = [
  { label: "All Products", to: "/essentials" },
  { label: "Fresh Vegetables", to: "/essentials/fresh-vegetables" },
  { label: "Whole Spices", to: "/essentials/whole-spices" },
  { label: "Ground Spices", to: "/essentials/ground-spices" },
  { label: "Pulses, Rice & Oilseeds", to: "/essentials/pulses-rice-oilseeds" },
  { label: "Bulk Orders", to: "/essentials/bulk-orders" },
  { label: "Request Quotation", to: "/essentials/request-quotation" },
];

const COMPLIANCE_FRAMEWORKS = [
  "IEC (DGFT Registration) & Commercial Export Filings",
  "APEDA Scheduled Product Compliance (where applicable)",
  "Spices Board CRES for Indian Spice Shipments (where applicable)",
  "FSSAI Food-Grade Processing & Packing Alignment",
  "Official Plant Quarantine Phytosanitary Certification",
  "Third-Party Pesticide MRL, Aflatoxin & Microbiology Lab Testing",
  "Harvest Lot Traceability & Destination-Specific Import Checks",
];

const BULK_ORDER_PILLARS = [
  {
    icon: Container,
    title: "LCL, Air Cargo & Reefer Containers",
    text: "Coordinate air-freighted fresh okra, chillies, and ginger from Mumbai/Delhi alongside temperature-controlled 20ft/40ft sea reefer onion and potato loads or dry 20ft/40ft container spice lots.",
  },
  {
    icon: Package,
    title: "Flexible Export Packaging (1 kg – 25 kg & Bulk)",
    text: "Available in ventilated CFB cartons, leno mesh sacks, jute bags, foil-lined moisture barriers, and multi-wall kraft bags sorted to importer destination rules.",
  },
  {
    icon: Anchor,
    title: "Indian Port Coordination & Incoterms",
    text: "Indicative quotations available on FOB (Nhava Sheva / Mundra / Kochi / air hubs), CIF, and CFR terms subject to current freight schedules and supplier confirmation.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Compliance & Pre-Shipment Review",
    text: "Zero unverified certification claims: buyer-specified third-party inspections, phytosanitary paperwork, and customs broker checks are arranged per shipment where applicable.",
  },
];

function EssentialsProductCard({ item, isSelected, onToggleSelect, onRequestSingleQuote }) {
  return (
    <article className="ess-card">
      <div className="ess-card-media">
        <img src={item.image} alt={`${item.name} — ${item.collection} export from India`} loading="lazy" />
        <span className="ess-badge">{item.collection}</span>
        <span className="ess-origin-badge">Origin: {item.origin}</span>
      </div>

      <div className="ess-card-body">
        <div className="ess-card-top">
          <span className="ess-form-tag">{item.form}</span>
          <span className="ess-ref-tag">{item.aavoraRef}</span>
        </div>

        <h3 className="ess-card-title">{item.name}</h3>
        <p className="ess-card-desc">{item.description}</p>

        <dl className="ess-specs-list">
          {item.varieties && (
            <div>
              <dt>Varieties</dt>
              <dd>{item.varieties}</dd>
            </div>
          )}
          <div>
            <dt>Grade &amp; Specs</dt>
            <dd>{item.gradeSpecs}</dd>
          </div>
          <div>
            <dt>Packaging</dt>
            <dd>{item.packaging}</dd>
          </div>
          <div>
            <dt>Minimum Order</dt>
            <dd>{item.moq}</dd>
          </div>
          <div className="ess-price-row">
            <dt>Indicative FOB Price</dt>
            <dd>{item.indicativeFob}</dd>
          </div>
        </dl>

        <div className="ess-card-actions">
          <button
            type="button"
            className={`ess-btn-select${isSelected ? " is-selected" : ""}`}
            onClick={() => onToggleSelect(item)}
            aria-pressed={isSelected}
          >
            {isSelected ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>In Quote List</span>
              </>
            ) : (
              <>
                <Plus size={14} aria-hidden="true" />
                <span>Add to Multi-Quote</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="ess-btn-quote"
            onClick={() => onRequestSingleQuote(item)}
          >
            <span>Request Quotation</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function EssentialsPage({ section = "all" }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuoteItems, setSelectedQuoteItems] = useState([]);
  const quotationRef = useRef(null);

  useEffect(() => {
    setSearchQuery("");
  }, [section]);

  function formatQuoteLabel(item) {
    return `${item.name} (${item.collection} · ${item.indicativeFob})`;
  }

  function handleToggleSelect(item) {
    const label = formatQuoteLabel(item);
    setSelectedQuoteItems((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  }

  function handleRequestSingleQuote(item) {
    const label = formatQuoteLabel(item);
    setSelectedQuoteItems((prev) => (prev.includes(label) ? prev : [...prev, label]));
    quotationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const query = searchQuery.trim().toLowerCase();

  const filteredVegetables = useMemo(
    () =>
      ESSENTIALS_FRESH_VEGETABLES.filter(
        (i) =>
          !query ||
          i.name.toLowerCase().includes(query) ||
          i.gradeSpecs.toLowerCase().includes(query) ||
          i.description.toLowerCase().includes(query),
      ),
    [query],
  );

  const filteredWholeSpices = useMemo(
    () =>
      ESSENTIALS_WHOLE_SPICES.filter(
        (i) =>
          !query ||
          i.name.toLowerCase().includes(query) ||
          i.gradeSpecs.toLowerCase().includes(query) ||
          i.description.toLowerCase().includes(query),
      ),
    [query],
  );

  const filteredGroundSpices = useMemo(
    () =>
      ESSENTIALS_GROUND_SPICES.filter(
        (i) =>
          !query ||
          i.name.toLowerCase().includes(query) ||
          i.gradeSpecs.toLowerCase().includes(query) ||
          i.description.toLowerCase().includes(query),
      ),
    [query],
  );

  const filteredAgriProducts = useMemo(
    () =>
      ESSENTIALS_AGRI_PRODUCTS.filter(
        (i) =>
          !query ||
          i.name.toLowerCase().includes(query) ||
          i.gradeSpecs.toLowerCase().includes(query) ||
          i.description.toLowerCase().includes(query),
      ),
    [query],
  );

  const showVeg = section === "all" || section === "fresh-vegetables";
  const showWholeSpices = section === "all" || section === "whole-spices";
  const showGroundSpices = section === "all" || section === "ground-spices";
  const showAgri = section === "all" || section === "pulses-rice-oilseeds";
  const showBulk = section === "all" || section === "bulk-orders";

  const pageMeta = {
    all: {
      title: "Aavora Essentials — Indian Fresh Vegetables, Whole Spices & Ground Spices Exporter",
      desc: "Source export-grade Indian red onions, potatoes, green chillies, okra, garlic, ginger, whole spices and ground spices with indicative FOB USD/MT rates.",
      path: "/essentials",
      heading: "Indian Agricultural & Spice Exports Built for Reliability.",
    },
    "fresh-vegetables": {
      title: "Fresh Indian Vegetables Export | Aavora Essentials",
      desc: "Export-sorted Indian red onions, potatoes, G4 green chillies, tender okra, garlic, fresh ginger and seasonal vegetables with indicative FOB USD/MT pricing.",
      path: "/essentials/fresh-vegetables",
      heading: "Collection A — Fresh Indian Vegetables for Global Importers.",
    },
    "whole-spices": {
      title: "Whole Indian Spices Export — Chillies, Turmeric, Cumin, Pepper | Aavora Essentials",
      desc: "Sortex-cleaned Indian whole spices including Teja & Kashmiri chillies, turmeric fingers, cumin, coriander, Malabar black pepper and green cardamom.",
      path: "/essentials/whole-spices",
      heading: "Collection B — Indian Whole Spices & Harvest Commodities.",
    },
    "ground-spices": {
      title: "Ground Indian Spices & Custom Spice Blends Export | Aavora Essentials",
      desc: "Ambient-milled turmeric powder, chilli powder, cumin powder, coriander powder, and custom spice formulations in 1 kg to 25 kg export packs.",
      path: "/essentials/ground-spices",
      heading: "Collection B — Ground Indian Spices & Custom Blends.",
    },
    "pulses-rice-oilseeds": {
      title: "Pulses, Chickpeas, Lentils, Basmati Rice & Oilseeds | Aavora Essentials",
      desc: "Supplier-verified Indian chickpeas, lentils, Basmati & non-Basmati rice, groundnuts, sesame seeds and selected oilseeds for export.",
      path: "/essentials/pulses-rice-oilseeds",
      heading: "Collection C — Pulses, Rice & Oilseed Commodities.",
    },
    "bulk-orders": {
      title: "Bulk Agricultural Orders, Air & Container Logistics | Aavora Essentials",
      desc: "Containerized spice lots, reefer vegetable loads, flexible 1–25 kg packing, and transparent FOB/CIF/CFR export coordination from India.",
      path: "/essentials/bulk-orders",
      heading: "Bulk Container & Air-Cargo Agricultural Supply.",
    },
    "request-quotation": {
      title: "Request Export Quotation — Vegetables & Spices | Aavora Essentials",
      desc: "Request a formal FOB, CIF, or CFR export quotation across multiple Indian agricultural vegetables, whole spices, and ground spices.",
      path: "/essentials/request-quotation",
      heading: "Request an International Agricultural Quotation.",
    },
  }[section];

  return (
    <div className="essentials-division-wrap">
      <SeoHead title={pageMeta.title} description={pageMeta.desc} path={pageMeta.path} />

      {/* Essentials Secondary Navigation Bar */}
      <nav className="essentials-subnav" aria-label="Aavora Essentials navigation">
        <div className="essentials-subnav-inner">
          <div className="essentials-subnav-brand">
            <Sprout size={15} aria-hidden="true" />
            <span>AAVORA ESSENTIALS</span>
          </div>
          <div className="essentials-subnav-links">
            {ESSENTIALS_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/essentials"}
                className={({ isActive }) =>
                  `essentials-sublink${isActive ? " is-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Agricultural Hero */}
      <section className="ess-hero">
        <div className="ess-hero-grid">
          <div className="ess-hero-copy">
            <p className="ess-eyebrow">AAVORA GLOBAL · AGRICULTURAL COMMODITIES DIVISION</p>
            <h1>{pageMeta.heading}</h1>
            <p className="ess-hero-lead">
              Supplying international importers, foodservice distributors, and wholesale spice
              buyers with graded Indian fresh vegetables, sortex-cleaned whole spices, and
              custom-packed ground spices from India&apos;s primary producing hubs.
            </p>
            <div className="ess-hero-metrics">
              <div>
                <strong>4 Export Collections</strong>
                <span>Vegetables · Whole &amp; Ground Spices · Pulses &amp; Rice</span>
              </div>
              <div>
                <strong>{ESSENTIALS_ALL_PRODUCTS.length} Commodities</strong>
                <span>100g–1 kg Retail · 5–50 kg Bulk &amp; Containers</span>
              </div>
              <div>
                <strong>FOB · CIF · CFR</strong>
                <span>Indicative USD / MT Trade Pricing</span>
              </div>
            </div>
            <div className="inline-actions" style={{ marginTop: "24px" }}>
              <a className="button ess-btn-primary" href="#essentials-quotation">
                <span>Request Multi-Product Quote</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                className="button ess-btn-outline"
                href={ESSENTIALS_CATALOGUE_PDF_URL}
                download="Aavora-Essentials-Agricultural-Export-Catalogue.pdf"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Export Catalogue PDF</span>
              </a>
              <a
                className="button ess-btn-outline"
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  "Hello Aavora Global (Aavora Essentials), I would like to discuss Indian fresh vegetable or spice exports.",
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp Export Desk</span>
              </a>
            </div>
          </div>

          <div className="ess-hero-visual">
            <img
              src="/images/essentials/essentials-entry-hero.webp"
              alt="Fresh Indian red onions, dried red chillies, golden turmeric fingers, cardamom and fresh vegetables"
            />
          </div>
        </div>
      </section>

      {/* Indicative FOB Disclaimer Bar & Sticky Multi-Quote Counter */}
      <section className="ess-notice-bar">
        <div className="ess-notice-inner">
          <div className="ess-notice-text">
            <Leaf size={16} aria-hidden="true" />
            <span>
              <strong>Pricing Notice:</strong> {ESSENTIALS_PRICE_DISCLAIMER}
            </span>
          </div>
          {selectedQuoteItems.length > 0 && (
            <a className="ess-cart-pill" href="#essentials-quotation">
              <span>{selectedQuoteItems.length} item(s) ready for quotation</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      {/* Search & Filter Toolbar (on product views) */}
      {(showVeg || showWholeSpices || showGroundSpices || showAgri) && (
        <section className="ess-toolbar-wrap">
          <div className="ess-toolbar">
            <div className="search-wrap" style={{ flex: "1 1 300px" }}>
              <Search size={16} className="search-icon" aria-hidden="true" />
              <label htmlFor="ess-search" className="sr-only">
                Search vegetables, spices, pulses and rice
              </label>
              <input
                id="ess-search"
                type="search"
                className="search-input"
                placeholder="Search onions, Teja chilli, cumin, turmeric, cardamom, Basmati, okra..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="ess-quick-tabs">
              <Link className={`ess-tab-chip${section === "all" ? " is-active" : ""}`} to="/essentials">
                All ({ESSENTIALS_ALL_PRODUCTS.length})
              </Link>
              <Link
                className={`ess-tab-chip${section === "fresh-vegetables" ? " is-active" : ""}`}
                to="/essentials/fresh-vegetables"
              >
                Vegetables ({ESSENTIALS_FRESH_VEGETABLES.length})
              </Link>
              <Link
                className={`ess-tab-chip${section === "whole-spices" ? " is-active" : ""}`}
                to="/essentials/whole-spices"
              >
                Whole Spices ({ESSENTIALS_WHOLE_SPICES.length})
              </Link>
              <Link
                className={`ess-tab-chip${section === "ground-spices" ? " is-active" : ""}`}
                to="/essentials/ground-spices"
              >
                Ground Spices ({ESSENTIALS_GROUND_SPICES.length})
              </Link>
              <Link
                className={`ess-tab-chip${section === "pulses-rice-oilseeds" ? " is-active" : ""}`}
                to="/essentials/pulses-rice-oilseeds"
              >
                Pulses, Rice &amp; Oilseeds ({ESSENTIALS_AGRI_PRODUCTS.length})
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* A. Fresh Vegetables */}
      {showVeg && (
        <section className="ess-section" id="fresh-vegetables" aria-labelledby="ess-veg-heading">
          <div className="ess-section-head">
            <div>
              <p className="ess-eyebrow">COLLECTION A · FRESH AGRICULTURAL PRODUCE</p>
              <h2 id="ess-veg-heading">Fresh Indian Vegetables</h2>
            </div>
            <p className="ess-section-intro">
              Graded Indian red onions, potatoes, chillies, okra, garlic, ginger, and weekly
              air-cargo vegetable assortments sorted to destination phytosanitary standards.
            </p>
          </div>

          <div className="ess-grid">
            {filteredVegetables.map((item) => (
              <EssentialsProductCard
                key={item.id}
                item={item}
                isSelected={selectedQuoteItems.includes(formatQuoteLabel(item))}
                onToggleSelect={handleToggleSelect}
                onRequestSingleQuote={handleRequestSingleQuote}
              />
            ))}
          </div>
        </section>
      )}

      {/* B. Indian Spices (Whole & Ground with Equal Prominence!) */}
      {(showWholeSpices || showGroundSpices) && (
        <section className="ess-section ess-section-spices" id="indian-spices" aria-labelledby="ess-spices-heading">
          <div className="ess-section-head">
            <div>
              <p className="ess-eyebrow">COLLECTION B · INDIAN SPICES (WHOLE &amp; GROUND)</p>
              <h2 id="ess-spices-heading">Indian Spices Export Division</h2>
            </div>
            <p className="ess-section-intro">
              Equally dedicated to Indian whole and ground spices—available in 1 kg, 5 kg,
              10 kg, and 25 kg export packs with clear indicative USD/MT benchmarks.
            </p>
          </div>

          {showWholeSpices && (
            <div className="ess-subblock">
              <div className="ess-subblock-header">
                <h3>B1. Whole Spices ({filteredWholeSpices.length})</h3>
                <span>Guntur · Unjha · Erode · Rajasthan · Malabar · Idukki</span>
              </div>
              <div className="ess-grid">
                {filteredWholeSpices.map((item) => (
                  <EssentialsProductCard
                    key={item.id}
                    item={item}
                    isSelected={selectedQuoteItems.includes(formatQuoteLabel(item))}
                    onToggleSelect={handleToggleSelect}
                    onRequestSingleQuote={handleRequestSingleQuote}
                  />
                ))}
              </div>
            </div>
          )}

          {showGroundSpices && (
            <div className="ess-subblock" style={{ marginTop: showWholeSpices ? "52px" : 0 }}>
              <div className="ess-subblock-header">
                <h3>B2. Ground Spices &amp; Custom Blends ({filteredGroundSpices.length})</h3>
                <span>1 kg · 5 kg · 10 kg · 25 kg High-Barrier &amp; Kraft Packs</span>
              </div>
              <div className="ess-grid">
                {filteredGroundSpices.map((item) => (
                  <EssentialsProductCard
                    key={item.id}
                    item={item}
                    isSelected={selectedQuoteItems.includes(formatQuoteLabel(item))}
                    onToggleSelect={handleToggleSelect}
                    onRequestSingleQuote={handleRequestSingleQuote}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Additional Agricultural Commodities: Pulses, Rice & Oilseeds */}
      {showAgri && (
        <section className="ess-section" id="pulses-rice-oilseeds" aria-labelledby="ess-agri-heading">
          <div className="ess-section-head">
            <div>
              <p className="ess-eyebrow">ADDITIONAL AGRICULTURAL PRODUCTS · SUPPLIER VERIFIED</p>
              <h2 id="ess-agri-heading">Pulses, Basmati &amp; Non-Basmati Rice &amp; Oilseeds</h2>
            </div>
            <p className="ess-section-intro">
              Sourced strictly through verified Indian millers and hullers subject to current
              crop availability and active export policy.
            </p>
          </div>

          <div className="ess-grid">
            {filteredAgriProducts.map((item) => (
              <EssentialsProductCard
                key={item.id}
                item={item}
                isSelected={selectedQuoteItems.includes(formatQuoteLabel(item))}
                onToggleSelect={handleToggleSelect}
                onRequestSingleQuote={handleRequestSingleQuote}
              />
            ))}
          </div>
        </section>
      )}

      {/* Bulk Orders & Trade Reliability */}
      {showBulk && (
        <section className="ess-section ess-section-bulk" aria-labelledby="ess-bulk-heading">
          <div className="ess-section-head">
            <div>
              <p className="ess-eyebrow">LOGISTICS · PACKAGING · COMPLIANCE COORDINATION</p>
              <h2 id="ess-bulk-heading">Bulk Orders, Regulatory Checks &amp; Export Readiness</h2>
            </div>
            <a
              className="button ess-btn-primary"
              href={ESSENTIALS_CATALOGUE_PDF_URL}
              download="Aavora-Essentials-Agricultural-Export-Catalogue.pdf"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download Full B2B PDF Catalogue</span>
            </a>
          </div>

          <div className="ess-bulk-grid">
            {BULK_ORDER_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article className="ess-bulk-card" key={pillar.title}>
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              );
            })}
          </div>

          <div className="ess-compliance-strip">
            <h3>Indian Export Compliance &amp; Lot Verification Framework</h3>
            <p>
              Regulatory registrations and third-party laboratory testing (pesticide residue MRL,
              aflatoxin, microbiology, moisture) are coordinated cleanly per destination rulebook—without
              unverified certification claims.
            </p>
            <ul className="ess-compliance-list">
              {COMPLIANCE_FRAMEWORKS.map((point) => (
                <li key={point}>
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Multi-Product Export Quotation Form */}
      <section
        id="essentials-quotation"
        ref={quotationRef}
        className="ess-quote-section"
        aria-labelledby="ess-quote-heading"
      >
        <div className="ess-quote-grid">
          <div className="ess-quote-intro">
            <p className="ess-eyebrow">EXPORT QUOTATION DESK</p>
            <h2 id="ess-quote-heading">Request a Commodity Quotation</h2>
            <p>
              Select one or multiple vegetables and spices above, specify packaging (1 kg to
              25 kg or container sacks), destination port, and preferred Incoterm (FOB / CIF / CFR).
            </p>
            <p className="ess-disclaimer-box">{ESSENTIALS_PRICE_DISCLAIMER}</p>
          </div>

          <div className="ess-quote-card">
            <ExportEnquiryForm
              divisionMode="essentials"
              initialSelectedProducts={selectedQuoteItems}
              onProductsChange={setSelectedQuoteItems}
              onClearSelectedProducts={() => setSelectedQuoteItems([])}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
