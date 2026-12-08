import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Download,
  Globe2,
  Layers3,
  MessageCircle,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import ProductCard from "../components/ProductCard";
import QuoteModal from "../components/QuoteModal";
import { BrandShowcasePanel } from "../components/BrandLogo";
import {
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_TELEPHONE,
} from "../components/EnquiryForm";
import { activeProducts, CATALOGUE_CATEGORIES } from "../data/catalogue";
import { STRATEGIC_COLLECTIONS } from "../data/strategicCollections";

const HOME_COLLECTIONS = CATALOGUE_CATEGORIES;

const SOURCING_APPROACH = [
  {
    number: "01",
    title: "Understand buyer requirements",
    description:
      "Review target product categories, interior style direction, quantities, dimensions, and destination market context.",
  },
  {
    number: "02",
    title: "Identify relevant products and suppliers",
    description:
      "Match your brief against curated furniture and interior collections from Indian suppliers.",
  },
  {
    number: "03",
    title: "Discuss specifications and commercial requirements",
    description:
      "Explore material options, finishes, dimensional adaptations, and indicative commercial terms.",
  },
  {
    number: "04",
    title: "Coordinate sourcing possibilities",
    description:
      "Facilitate clear dialogue between international buyers and relevant suppliers for sample or project evaluation.",
  },
  {
    number: "05",
    title: "Support communication through the sourcing process",
    description:
      "Maintain an organized point of contact across product selection, specification alignment, and enquiry follow-up.",
  },
];

const INDUSTRIES_LIST = [
  "Furniture retailers",
  "Furniture wholesalers",
  "Hotels and hospitality businesses",
  "Interior designers",
  "Architects",
  "Commercial project businesses",
  "Residential project buyers",
];

const WHY_AAVORA = [
  {
    icon: Globe2,
    title: "India-based sourcing network",
    description:
      "Operating from Jodhpur, Rajasthan, connecting international buyers with Indian furniture suppliers.",
  },
  {
    icon: Sparkles,
    title: "Curated product selection",
    description:
      "Source-verified furniture and decorative pieces presented with clear materials and dimensions.",
  },
  {
    icon: Layers3,
    title: "Multiple furniture categories",
    description:
      "Eight structured collections spanning hospitality, residential, dining, bedroom, office, and décor.",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom requirement discussions",
    description:
      "Discuss dimension adjustments, finishes, and material combinations per project brief.",
  },
  {
    icon: Compass,
    title: "Buyer-oriented sourcing approach",
    description:
      "Focused on clarity, honest specification presentation, and responsive B2B communication.",
  },
];

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aavora Global",
  url: "https://aavoraglobal.in",
  description:
    "India-based international furniture sourcing and trade intermediary connecting global buyers with Indian furniture suppliers.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jodhpur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: WHATSAPP_NUMBER_TELEPHONE,
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

const HERO_WHATSAPP_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  "Hello Aavora Global, I'd like to discuss a furniture sourcing requirement."
)}`;

export default function HomePage() {
  const [quoteProduct, setQuoteProduct] = useState(null);
  const featuredProducts = activeProducts.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <SeoHead
        title="Aavora Global — Curated Furniture & Artisanal Sourcing from India"
        description="Distinctive furniture, handcrafted statement pieces and bespoke sourcing for interior designers, architects, hospitality projects and premium buyers worldwide."
        path="/"
        jsonLd={ORG_JSON_LD}
      />

      {/* Full-Screen Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=85"
          alt="Sunlit architectural interior with natural wood and upholstered furniture"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">CURATED FURNITURE &amp; ARTISANAL SOURCING FROM INDIA</p>
          <h1 id="hero-title">
            Furniture &amp; Artisanal Sourcing from India
          </h1>
          <p className="hero-copy">
            Distinctive furniture, handcrafted statement pieces and bespoke sourcing for
            interior designers, architects, hospitality projects and premium buyers worldwide.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" to="/collections">
              Explore Collections <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button-outline" to="/contact">
              Discuss Your Requirements <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a
              className="button button-outline"
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
        <a className="hero-scroll" href="#introduction" aria-label="Scroll to introduction">
          <span>Discover Aavora</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>

      {/* A. Introduction */}
      <motion.section {...fadeUp} className="about-section section-pad" id="introduction">
        <BrandShowcasePanel />
        <div className="about-copy">
          <p className="eyebrow">A thoughtful point of connection</p>
          <h2>Connecting global buyers with Indian furniture partners.</h2>
          <div className="about-body">
            <p>
              Based in Jodhpur, Rajasthan, Aavora Global operates as an international
              furniture sourcing and trade partner focused on project-based sourcing
              solutions and curated furniture collections.
            </p>
            <p>
              Whether you are sourcing for retail assortments, residential developments,
              commercial interiors, or hospitality spaces, we coordinate buyer requirements
              with relevant Indian manufacturing and artisanal sourcing partners across solid wood,
              bone inlay, mother-of-pearl, rattan, and upholstered silhouettes.
            </p>
          </div>
          <div className="inline-actions">
            <Link className="text-link" to="/about">
              About Aavora Global <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="text-link" to="/sourcing-solutions">
              Sourcing Solutions <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* A2. One Piece. Distinctive Character. + Four Strategic Collections */}
      <motion.section {...fadeUp} className="one-piece-band section-pad" aria-labelledby="one-piece-heading">
        <div className="one-piece-grid">
          <div>
            <p className="eyebrow">SINGLE PIECE · SMALL BATCH · PROJECT SOURCING</p>
            <h2 id="one-piece-heading">ONE PIECE. DISTINCTIVE CHARACTER.</h2>
            <p className="about-body">
              Aavora Global supports single-piece statement sourcing—enabling interior
              designers, architects, and private project clients to source one focal
              bone-inlay console, mother-of-pearl cabinet, or handcrafted mirror directly
              from India without minimum container requirements.
            </p>
            <div className="inline-actions">
              <Link className="button button-forest" to="/collections/statement-pieces">
                Explore Statement Pieces <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link className="button button-dark" to="/request-a-quote?quantity=One%20piece">
                Request Single-Piece Quote <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="one-piece-visual">
            <img
              src="/images/products/aztec-noir-geometric-inlay-console-table/01.webp"
              alt="Geometric bone inlay entryway console table sourced individually from India"
              loading="lazy"
            />
          </div>
        </div>

        <div className="strategic-grid-4" style={{ marginTop: "48px" }}>
          {STRATEGIC_COLLECTIONS.map((col) => (
            <article className="editorial-info-card strategic-col-card" key={col.slug}>
              <Link to={col.path} className="strategic-col-thumb">
                <img src={col.heroImage} alt={`${col.title} collection`} loading="lazy" />
                <span className="editorial-card-num" style={{ position: "absolute", top: "10px", left: "10px", background: "rgba(247,245,240,0.92)", padding: "3px 8px", margin: 0 }}>{col.number}</span>
              </Link>
              <h3>
                <Link to={col.path}>{col.title}</Link>
              </h3>
              <p>{col.summary}</p>
              <div style={{ marginTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                <Link className="text-link" to={col.path}>
                  View Collection <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* B. Featured Collections */}
      <motion.section {...fadeUp} className="collections-section section-pad" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Curated Furniture Collections</p>
            <h2>
              Explore collections
              <br />
              by space and craft.
            </h2>
          </div>
          <div className="section-heading-aside">
            <p className="section-intro">
              Select a category to browse source-verified designs in our digital showroom.
            </p>
            <Link className="text-link" to="/collections">
              View all 8 collections <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="collection-grid">
          {HOME_COLLECTIONS.map((item) => (
            <article className="collection-card" key={item.slug}>
              <Link
                className="collection-image-wrap"
                to={`/catalogue?category=${encodeURIComponent(item.name)}`}
                aria-label={`Explore ${item.name}`}
              >
                <img src={item.image} alt={`${item.name} showcase`} loading="lazy" />
                <span className="collection-number">{item.number}</span>
                <span className="collection-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
              <div className="collection-info">
                <h3>
                  <Link to={`/catalogue?category=${encodeURIComponent(item.name)}`}>
                    {item.shortLabel}
                  </Link>
                </h3>
                <p>{item.description}</p>
                <span className="collection-pieces">{item.pieces}</span>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* B2. Saudi Table Collection Promotional Section */}
      <motion.section {...fadeUp} className="saudi-promo-section section-pad" aria-labelledby="saudi-promo-heading">
        <div className="saudi-promo-grid">
          <div className="saudi-promo-copy">
            <p className="eyebrow">SAUDI TABLE COLLECTION</p>
            <p className="arabic-eyebrow" lang="ar" dir="rtl">
              مجموعة الطاولات المختارة للمملكة العربية السعودية
            </p>
            <h2 id="saudi-promo-heading">Tables Crafted to Shape the Space</h2>
            <p className="about-body">
              Explore a curated selection of dining, coffee, console and occasional tables
              sourced through India&apos;s furniture network for residential, hospitality and
              commercial interiors in Saudi Arabia.
            </p>
            <div className="inline-actions">
              <Link className="button button-forest" to="/saudi-tables">
                Explore Collection <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                className="button button-dark"
                href="/catalogues/aavora-saudi-table-collection.pdf"
                download="Aavora-Global-Saudi-Table-Collection.pdf"
              >
                Download Catalogue <Download size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="saudi-promo-mosaic">
            <Link to="/saudi-tables" className="saudi-mosaic-main" aria-label="Explore Saudi Dining Tables">
              <img
                src="/images/saudi-tables/tisbury-8-seater-dining-table/01.webp"
                alt="Tisbury 8 Seater solid wood dining table"
                loading="lazy"
              />
              <span>Dining Tables</span>
            </Link>
            <div className="saudi-mosaic-stack">
              <Link to="/saudi-tables" className="saudi-mosaic-tile" aria-label="Explore Saudi Coffee Tables">
                <img
                  src="/images/saudi-tables/cleo-noor-inlay-coffee-table/01.webp"
                  alt="Cleo Noor geometric inlay coffee table"
                  loading="lazy"
                />
                <span>Coffee &amp; Majlis Tables</span>
              </Link>
              <Link to="/saudi-tables" className="saudi-mosaic-tile" aria-label="Explore Saudi Console Tables">
                <img
                  src="/images/saudi-tables/aztec-noir-geometric-inlay-console-table/01.webp"
                  alt="Aztec Noir inlay entryway console table"
                  loading="lazy"
                />
                <span>Console &amp; Accent Tables</span>
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* C. Our Sourcing Approach */}
      <motion.section {...fadeUp} className="custom-section">
        <div className="custom-image">
          <img
            src="/images/products/rajputana-solid-wood-bar-cabinet-with-brass-work-single-door/01.webp"
            alt="Solid wood bar cabinet with traditional brass panel detailing"
            loading="lazy"
          />
          <div className="image-caption">
            <span>Our Sourcing Approach</span>
            <span>Jodhpur · India</span>
          </div>
        </div>
        <div className="custom-content">
          <p className="eyebrow">Our Sourcing Approach</p>
          <h2>Connecting Global Buyers with Indian Furniture.</h2>
          <p className="custom-copy">
            Aavora Global operates as an international furniture sourcing and trade partner
            based in Jodhpur, Rajasthan. We coordinate buyer requirements with relevant
            Indian furniture and artisanal sourcing partners across residential, hospitality,
            and commercial interiors—spanning bone inlay, mother-of-pearl, solid wood,
            statement handicrafts, and bespoke specifications.
          </p>

          <div className="process-list">
            {SOURCING_APPROACH.map((step) => (
              <div className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="inline-actions" style={{ marginTop: "24px" }}>
            <Link className="button button-forest" to="/sourcing-solutions">
              Explore Sourcing Solutions <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="button button-dark" to="/contact">
              Discuss Your Requirements <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* D. Industries We Serve */}
      <motion.section {...fadeUp} className="industries-band section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Who We Work With</p>
            <h2>
              Tailored for global trade
              <br />
              &amp; interior professionals.
            </h2>
          </div>
          <Link className="text-link" to="/industries">
            Explore Industries <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="industries-pills">
          {INDUSTRIES_LIST.map((ind) => (
            <Link key={ind} to="/industries" className="industry-pill">
              <Building2 size={15} aria-hidden="true" />
              <span>{ind}</span>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* E. Featured Products */}
      <motion.section {...fadeUp} className="featured-products-section section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Digital Furniture Showroom</p>
            <h2>
              Selected pieces from
              <br />
              our active catalogue.
            </h2>
          </div>
          <Link className="button button-forest" to="/catalogue">
            Explore Full Catalogue ({activeProducts.length}) <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEnquire={setQuoteProduct}
            />
          ))}
        </div>
      </motion.section>

      {/* F. Why Work With Aavora */}
      <motion.section {...fadeUp} className="why-section section-pad">
        <div className="why-heading">
          <p className="eyebrow">Why Work With Aavora</p>
          <h2>
            Clarity, curation, and
            <br />
            buyer-focused sourcing.
          </h2>
        </div>
        <div className="capability-grid capability-grid-5">
          {WHY_AAVORA.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="capability-card" key={item.title}>
                <span className="capability-number">0{index + 1}</span>
                <div className="capability-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.4} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </motion.section>

      {/* G. Final CTA */}
      <motion.section {...fadeUp} className="final-cta-band section-pad">
        <div className="final-cta-inner">
          <p className="eyebrow hero-eyebrow">International Sourcing Desk</p>
          <h2>Let&apos;s Find the Right Furniture for Your Market.</h2>
          <p>
            Share your project brief, selected catalogue items, or custom specifications.
            Our team in Jodhpur coordinates with relevant sourcing partners and guides you
            through the next steps.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link className="button button-light" to="/collections">
              Explore Collections <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button-outline" to="/contact">
              Discuss Your Requirements <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a
              className="button button-outline"
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </motion.section>

      <QuoteModal product={quoteProduct} onClose={() => setQuoteProduct(null)} />
    </>
  );
}
