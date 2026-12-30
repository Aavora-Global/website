import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Compass,
  Download,
  Gem,
  Home,
  Hotel,
  Layers3,
  MessageCircle,
  Palette,
  PenTool,
  Ruler,
  Sparkles,
  Store,
  Warehouse,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import ProductCard from "../components/ProductCard";
import QuoteModal from "../components/QuoteModal";
import {
  IconText,
  PrimaryButton,
  SecondaryButton,
  SectionHeading,
} from "../components/ui";
import {
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_TELEPHONE,
} from "../components/EnquiryForm";
import { BRASS_STATUES_CATALOG } from "../data/brassCatalog";
import { activeProducts, CATALOGUE_CATEGORIES } from "../data/catalogue";
import { HOME_SEO, LOCAL_BUSINESS_SCHEMA } from "../data/seoConfig";
import { STRATEGIC_COLLECTIONS } from "../data/strategicCollections";

const HOME_COLLECTIONS = CATALOGUE_CATEGORIES;

const SOURCING_APPROACH = [
  {
    number: "01",
    title: "Understand buyer requirements",
    description:
      "Review target product categories, interior style direction, quantities, dimensions, and destination context.",
  },
  {
    number: "02",
    title: "Identify relevant products and manufacturing partners",
    description:
      "Match your brief against curated furniture and artisanal collections vetted through Jodhpur trade networks.",
  },
  {
    number: "03",
    title: "Align specifications and feasibility",
    description:
      "Clarify timber species, inlay patterns, finishes, dimensional adaptations, and indicative commercial terms.",
  },
  {
    number: "04",
    title: "Coordinate single-piece or project sampling",
    description:
      "Facilitate clear dialogue for single statement pieces, finish swatches, or multi-room procurement.",
  },
];

const EDITORIAL_INDUSTRIES = [
  {
    icon: Store,
    title: "Furniture retailers",
    detail: "Distinctive display collections and small-batch seasonal assortments.",
  },
  {
    icon: Warehouse,
    title: "Furniture wholesalers",
    detail: "Category-wide wood, metal, and artisanal craft sourcing programs.",
  },
  {
    icon: Hotel,
    title: "Hotels and hospitality",
    detail: "Guestroom tables, lobby statement consoles, and lounge seating.",
  },
  {
    icon: Palette,
    title: "Interior designers",
    detail: "Moodboard-matched focal pieces without container minimums.",
  },
  {
    icon: PenTool,
    title: "Architects",
    detail: "Proportion-accurate custom pieces aligned with spatial elevations.",
  },
  {
    icon: Briefcase,
    title: "Commercial projects",
    detail: "Restaurants, offices, clinics, and hospitality lounges.",
  },
  {
    icon: Home,
    title: "Residential projects",
    detail: "Private villas, penthouses, and bespoke dining or living focal pieces.",
  },
];

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aavora Global",
  url: "https://aavoraglobal.in",
  description:
    "India-based international furniture sourcing and trade intermediary connecting global buyers with Indian furniture partners.",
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

const HERO_WHATSAPP_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  "Hello Aavora Global, I'd like to discuss a furniture sourcing requirement."
)}`;

const FALLBACK_HERO_IMG =
  "/images/products/rajputana-solid-wood-bar-cabinet-with-brass-work-single-door/01.webp";

export default function HomePage() {
  const [quoteProduct, setQuoteProduct] = useState(null);
  const [heroSrc, setHeroSrc] = useState("/images/luxury/luxury-entry-hero.webp");
  const featuredProducts = activeProducts.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <SeoHead
        title={HOME_SEO.title}
        description={HOME_SEO.description}
        shareDescription={HOME_SEO.shareDescription}
        keywords={HOME_SEO.keywords}
        path="/"
        breadcrumbs={HOME_SEO.breadcrumbs}
        jsonLd={LOCAL_BUSINESS_SCHEMA}
      />

      {/* 1. Premium Aavora Luxury Hero */}
      <section className="hero lux-home-hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={heroSrc}
          onError={() => {
            if (heroSrc !== FALLBACK_HERO_IMG) setHeroSrc(FALLBACK_HERO_IMG);
          }}
          alt="Aavora Luxury antique brass sculptures and dark walnut handcrafted furniture"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">
            AAVORA LUXURY · INDIA CRAFTSMANSHIP, BRASS &amp; ARCHITECTURAL FURNITURE
          </p>
          <h1 id="hero-title">
            Premium Brass Statues &amp; Handcrafted Indian Furniture
          </h1>
          <p className="hero-copy">
            Curated heirloom Indian metalwork, solid wood furniture, and bespoke sourcing for
            international retailers, luxury hotels, interior designers, and furniture wholesalers.
          </p>
          <div className="hero-actions">
            <PrimaryButton tone="light" to="/luxury/brass">
              <IconText>Brass Statues (₹1,600/kg)</IconText>
              <ArrowRight size={15} aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton tone="light-outline" to="/collections">
              <IconText>Furniture Collections</IconText>
              <ArrowUpRight size={15} aria-hidden="true" />
            </SecondaryButton>
            <SecondaryButton tone="light-outline" to="/essentials">
              <IconText>Aavora Essentials (Agri &amp; Spices)</IconText>
              <ArrowRight size={15} aria-hidden="true" />
            </SecondaryButton>
          </div>
        </div>
        <a className="hero-scroll" href="#brass-showcase" aria-label="Scroll to brass collection">
          <IconText icon={ArrowDown} iconSize={14}>
            Discover Aavora Luxury
          </IconText>
        </a>
      </section>

      {/* 1B. Brass Statues & Sculptures Division Feature (₹1,600/kg) */}
      <section className="lux-section" id="brass-showcase" aria-labelledby="home-brass-heading">
        <div className="lux-section-head">
          <div>
            <p className="lux-eyebrow">HANDCRAFTED METALWORK · INDICATIVE RATE ₹1,600 / KG</p>
            <h2 id="home-brass-heading">Brass Statues &amp; Decorative Sculptures</h2>
          </div>
          <Link className="text-link lux-text-link" to="/luxury/brass">
            <IconText>View Full Brass &amp; Furniture Catalogue</IconText>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="lux-grid">
          {BRASS_STATUES_CATALOG.map((item) => (
            <article className="lux-card" key={item.id}>
              <Link to="/luxury/brass" className="lux-card-media">
                <img src={item.image} alt={`${item.name} — Aavora Luxury India`} loading="eager" />
                <span className="lux-price-pill">{item.priceLabel}</span>
              </Link>
              <div className="lux-card-body">
                <div className="lux-card-meta">
                  <span>{item.group}</span>
                  <span>{item.aavoraRef}</span>
                </div>
                <h3>
                  <Link to="/luxury/brass">{item.name}</Link>
                </h3>
                <p className="lux-card-desc">{item.description}</p>
                <div className="lux-card-actions">
                  <Link to="/luxury/brass" className="lux-btn-toggle">
                    <span>Specifications</span>
                  </Link>
                  <Link
                    to={`/luxury/brass?product=${encodeURIComponent(item.name)}#luxury-quotation`}
                    className="lux-btn-quote"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Sourcing Approach */}
      <section
        className="custom-section home-section"
        id="sourcing-approach"
        aria-labelledby="sourcing-approach-heading"
      >
        <div className="custom-image">
          <img
            src="/images/products/rajputana-solid-wood-bar-cabinet-with-brass-work-single-door/01.webp"
            alt="Solid wood cabinet with brass detailing coordinated through Indian craft workshops"
            loading="lazy"
          />
          <div className="image-caption">
            <span>Our Sourcing Approach</span>
            <span>Jodhpur · India</span>
          </div>
        </div>
        <div className="custom-content">
          <p className="eyebrow">Our Sourcing Approach</p>
          <h2 id="sourcing-approach-heading">
            Connecting Global Buyers with Indian Furniture.
          </h2>
          <p className="custom-copy">
            Aavora Global operates as an international furniture sourcing and trade partner
            based in Jodhpur, Rajasthan. We coordinate buyer requirements with relevant
            Indian furniture and artisanal sourcing partners across residential, hospitality,
            and commercial interiors.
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

          <div className="inline-actions">
            <PrimaryButton to="/sourcing-solutions">
              <IconText>Explore Sourcing Solutions</IconText>
              <ArrowRight size={15} aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton to="/about">
              <IconText>About Aavora Global</IconText>
              <ArrowUpRight size={15} aria-hidden="true" />
            </SecondaryButton>
          </div>
        </div>
      </section>

      {/* 3. Who We Work With (Redesigned Editorial Industry Layout) */}
      <section
        className="industries-editorial-section section-pad-compact"
        id="industries"
        aria-labelledby="industries-heading"
      >
        <SectionHeading
          eyebrow="Who We Work With"
          title="Tailored for Global Trade & Interior Professionals."
          id="industries-heading"
          intro="Structured sourcing coordination for private residential schemes, hospitality procurement teams, and retail buyers worldwide."
          action={
            <Link className="text-link" to="/industries">
              <IconText>Explore Buyer Sectors</IconText>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          }
        />

        <div className="editorial-industry-grid">
          {EDITORIAL_INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to="/industries"
                className="editorial-industry-item"
              >
                <div className="editorial-industry-head">
                  <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                  <h3>{item.title}</h3>
                </div>
                <p>{item.detail}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Selected Furniture Collections */}
      <section
        className="collections-section section-pad"
        id="collections"
        aria-labelledby="collections-heading"
      >
        <SectionHeading
          eyebrow="Selected Furniture Collections"
          title="Explore collections by space and craft."
          id="collections-heading"
          intro="Browse eight structured furniture and decor categories across Jodhpur solid timber, metal detailing, and handcrafted surfaces."
          action={
            <Link className="text-link" to="/collections">
              <IconText>View all 8 collections</IconText>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          }
        />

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
                  <ArrowUpRight size={17} />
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

        {/* Selected Showroom Pieces */}
        <div className="showroom-subsection">
          <SectionHeading
            eyebrow="Digital Furniture Showroom"
            title="Selected pieces from our active catalogue."
            action={
              <PrimaryButton to="/catalogue">
                <IconText>Explore Full Catalogue ({activeProducts.length})</IconText>
                <ArrowRight size={15} aria-hidden="true" />
              </PrimaryButton>
            }
          />

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priority
                onEnquire={setQuoteProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bone-Inlay & Mother-of-Pearl Feature Section */}
      <section
        className="craft-feature-section section-pad-compact"
        id="bone-inlay-feature"
        aria-labelledby="craft-feature-heading"
      >
        <SectionHeading
          eyebrow="Artisanal Heritage Crafts"
          title="Bone Inlay & Mother-of-Pearl Craftsmanship."
          id="craft-feature-heading"
          intro="Hand-cut camel bone and natural mother-of-pearl pieces set over seasoned timber framing, coordinated individually or for hospitality suites after workshop verification."
        />

        <div className="craft-duo-grid">
          <article className="craft-duo-card">
            <Link to="/collections/bone-inlay" className="craft-duo-media">
              <img
                src="/images/saudi-tables/aztec-noir-geometric-inlay-console-table/01.webp"
                alt="Handcrafted geometric bone inlay console table"
                loading="lazy"
              />
            </Link>
            <div className="craft-duo-body">
              <p className="eyebrow">Signature Surface Craft</p>
              <h3>Bone Inlay Furniture</h3>
              <p>
                Intricate floral, stripes, chevron, and geometric patterns inlaid by Rajasthan
                artisans for consoles, coffee tables, bedside chests, and framed mirrors.
              </p>
              <Link className="text-link" to="/collections/bone-inlay">
                <IconText>Explore Bone Inlay Collection</IconText>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="craft-duo-card">
            <Link to="/collections/mother-of-pearl" className="craft-duo-media">
              <img
                src="/images/saudi-tables/cleo-noor-inlay-coffee-table/01.webp"
                alt="Luminous mother-of-pearl inlay coffee table"
                loading="lazy"
              />
            </Link>
            <div className="craft-duo-body">
              <p className="eyebrow">Luminous Shell Craft</p>
              <h3>Mother-of-Pearl Collection</h3>
              <p>
                Warm neutral and opalescent shell inlay accents tailored for understated luxury
                living rooms, master suites, boutique salons, and formal majlis interiors.
              </p>
              <Link className="text-link" to="/collections/mother-of-pearl">
                <IconText>Explore Mother of Pearl</IconText>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Individual Statement Pieces */}
      <section
        className="one-piece-band section-pad"
        id="statement-pieces"
        aria-labelledby="one-piece-heading"
      >
        <div className="one-piece-grid">
          <div>
            <p className="eyebrow">SINGLE PIECE · FOCAL ACCENTS · SMALL BATCH</p>
            <h2 id="one-piece-heading">Individual Statement Pieces.</h2>
            <p className="about-body">
              Aavora Global supports single-piece statement sourcing—allowing interior
              designers, architects, and private residential projects to source one focal
              bone-inlay console, mother-of-pearl cabinet, or architectural mirror directly
              from India without container minimums.
            </p>
            <div className="inline-actions">
              <PrimaryButton to="/collections/statement-pieces">
                <IconText>Explore Statement Pieces</IconText>
                <ArrowRight size={15} aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton to="/request-a-quote?paths=statement">
                <IconText>Request Single-Piece Quote</IconText>
                <ArrowUpRight size={15} aria-hidden="true" />
              </SecondaryButton>
            </div>
          </div>

          <div className="one-piece-visual">
            <img
              src="/images/saudi-tables/aurelio-sculptural-inlay-console-table/01.webp"
              alt="Sculptural statement console sourced individually from India"
              loading="lazy"
            />
          </div>
        </div>

        <div className="strategic-grid-4">
          {STRATEGIC_COLLECTIONS.map((col) => (
            <article className="editorial-info-card strategic-col-card" key={col.slug}>
              <Link to={col.path} className="strategic-col-thumb">
                <img src={col.heroImage} alt={`${col.title} collection`} loading="lazy" />
                <span className="editorial-card-badge">{col.number}</span>
              </Link>
              <h3>
                <Link to={col.path}>{col.title}</Link>
              </h3>
              <p>{col.summary}</p>
              <Link className="text-link" to={col.path}>
                <IconText>View Collection</IconText>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 7. For Designers Section */}
      <section
        className="home-band-light section-pad-compact"
        id="for-designers"
        aria-labelledby="for-designers-heading"
      >
        <div className="about-section">
          <div className="about-visual-frame">
            <img
              src="/images/saudi-tables/jordan-oval-inlay-coffee-table/01.webp"
              alt="Handcrafted oval coffee table curated for interior designer schemes"
              loading="lazy"
            />
          </div>
          <div className="about-copy">
            <p className="eyebrow">FOR INTERIOR DESIGNERS &amp; ARCHITECTS</p>
            <h2 id="for-designers-heading">
              A Dedicated India Sourcing Partner Behind Your Studio.
            </h2>
            <div className="about-body">
              <p>
                Whether specifying a hero table for a residential penthouse or assembling a
                cohesive room schedule for a hospitality project, Aavora Global saves studio
                procurement hours with clear material checks, custom dimension reviews, and
                transparent coordination from Jodhpur.
              </p>
            </div>
            <div className="inline-actions">
              <PrimaryButton to="/for-designers">
                <IconText>Explore For Designers</IconText>
                <ArrowRight size={15} aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton
                href="/catalogues/aavora-designer-trade-collection.pdf"
                download="Aavora-Global-Designer-Trade-Collection.pdf"
              >
                <IconText icon={Download} iconSize={15}>
                  Designer Trade PDF
                </IconText>
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Custom Sourcing */}
      <section
        className="home-band-surface section-pad-compact"
        id="custom-sourcing"
        aria-labelledby="custom-sourcing-heading"
      >
        <div className="two-col-trade-grid">
          <div className="editorial-info-card">
            <p className="eyebrow">BESPOKE DIMENSIONS &amp; FINISHES</p>
            <h2 id="custom-sourcing-heading" className="editorial-h2">
              Custom Sourcing from Photograph or Sketch.
            </h2>
            <p className="about-body" style={{ marginTop: "12px" }}>
              Need a custom dining table length, adapted console depth, specific timber stain,
              or tailored bone-inlay colourway? Share your elevation, reference photograph, or
              material note and our team checks manufacturing feasibility directly with Indian
              artisans and timber workshops.
            </p>
            <div className="inline-actions">
              <PrimaryButton to="/custom-sourcing">
                <IconText icon={Ruler} iconSize={15}>
                  Explore Custom Sourcing
                </IconText>
                <ArrowRight size={15} aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>

          <div className="editorial-cards-grid editorial-cards-2">
            <article className="editorial-info-card">
              <span className="editorial-card-num">01</span>
              <h3>Upload Moodboard or Sketch</h3>
              <p>
                Share reference pulls, dimensions, or architect CAD drawings through our 3-step
                consultation intake.
              </p>
            </article>
            <article className="editorial-info-card">
              <span className="editorial-card-num">02</span>
              <h3>Workshop Feasibility Check</h3>
              <p>
                We confirm timber seasoning, inlay geometry, joinery structure, and finish matching
                before sampling.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 9. Project Sourcing & Saudi Tables Collection */}
      <section
        className="saudi-promo-section section-pad-compact"
        id="project-sourcing"
        aria-labelledby="project-sourcing-heading"
      >
        <div className="saudi-promo-grid">
          <div className="saudi-promo-copy">
            <p className="eyebrow">HOSPITALITY · VILLAS · REGIONAL PROJECTS</p>
            <p className="arabic-eyebrow" lang="ar" dir="rtl">
              تجهيز المشاريع والطاولات المختارة
            </p>
            <h2 id="project-sourcing-heading">
              Project Sourcing &amp; Curated Table Collections
            </h2>
            <p className="about-body">
              Coordinate multi-room villa packages, hotel guestroom tables, restaurant
              assortments, and Saudi Arabia market-ready dining, majlis coffee, and console
              tables through India&apos;s manufacturing network.
            </p>
            <div className="inline-actions">
              <PrimaryButton to="/project-sourcing">
                <IconText icon={Layers3} iconSize={15}>
                  Explore Project Sourcing
                </IconText>
                <ArrowRight size={15} aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton to="/saudi-tables">
                <IconText icon={Building2} iconSize={15}>
                  Saudi Table Collection
                </IconText>
              </SecondaryButton>
            </div>
          </div>

          <div className="saudi-promo-mosaic">
            <Link
              to="/saudi-tables"
              className="saudi-mosaic-main"
              aria-label="Explore Saudi Dining Tables"
            >
              <img
                src="/images/saudi-tables/tisbury-8-seater-dining-table/01.webp"
                alt="Tisbury 8 Seater solid wood dining table"
                loading="lazy"
              />
              <span>Dining Tables</span>
            </Link>
            <div className="saudi-mosaic-stack">
              <Link
                to="/saudi-tables"
                className="saudi-mosaic-tile"
                aria-label="Explore Saudi Coffee Tables"
              >
                <img
                  src="/images/saudi-tables/cleo-noor-inlay-coffee-table/01.webp"
                  alt="Cleo Noor geometric inlay coffee table"
                  loading="lazy"
                />
                <span>Coffee &amp; Majlis Tables</span>
              </Link>
              <Link
                to="/saudi-tables"
                className="saudi-mosaic-tile"
                aria-label="Explore Saudi Console Tables"
              >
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
      </section>

      {/* 9B. Dual-Division International Export Hubs & Resources */}
      <section className="home-export-hubs section-pad" aria-labelledby="export-hubs-heading">
        <div className="section-inner">
          <SectionHeading
            eyebrow="AAVORA LUXURY & AAVORA ESSENTIALS"
            title="Dedicated Export Divisions from India"
            subtitle="Explore indexable wholesale export hubs across furniture, Indian brass, bulk whole & ground spices, fresh produce, and buyer import guides."
            headingId="export-hubs-heading"
          />
          <div className="seo-4col-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <Link to="/furniture-export" className="seo-hub-link-card">
              <span>AAVORA LUXURY</span>
              <strong>Furniture Exports from India</strong>
              <p>Solid wood, bone inlay, bar &amp; hospitality furniture.</p>
            </Link>
            <Link to="/brass-export" className="seo-hub-link-card">
              <span>AAVORA LUXURY</span>
              <strong>Indian Brass Exporters</strong>
              <p>Statues, home décor, chandeliers &amp; Aligarh hardware.</p>
            </Link>
            <Link to="/spices-export" className="seo-hub-link-card is-ess">
              <span>AAVORA ESSENTIALS</span>
              <strong>Whole &amp; Ground Spice Exports</strong>
              <p>Teja chilli, turmeric, cumin, cardamom &amp; custom blends.</p>
            </Link>
            <Link to="/fresh-vegetables-export" className="seo-hub-link-card is-ess">
              <span>AAVORA ESSENTIALS</span>
              <strong>Fresh Vegetable Exports</strong>
              <p>Nasik red onions, potatoes, okra, chillies &amp; ginger.</p>
            </Link>
            <Link to="/agricultural-products-export" className="seo-hub-link-card is-ess">
              <span>AAVORA ESSENTIALS</span>
              <strong>Pulses, Rice &amp; Oilseeds</strong>
              <p>1121 Basmati, chickpeas, lentils &amp; sesame seeds.</p>
            </Link>
            <Link to="/guides" className="seo-hub-link-card">
              <span>BUYER ADVISORY</span>
              <strong>Import Guides &amp; Markets</strong>
              <p>Compliance checklists for UAE, Saudi, UK, EU &amp; USA buyers.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Final Enquiry CTA */}
      <section className="final-cta-band section-pad" aria-labelledby="final-cta-heading">
        <div className="final-cta-inner">
          <p className="eyebrow hero-eyebrow">International Export &amp; Sourcing Desk</p>
          <h2 id="final-cta-heading">Source Furniture, Brass &amp; Agricultural Commodities from India.</h2>
          <p>
            Share your project brief, brass product references, or wholesale food commodity schedule.
            Our Jodhpur desk coordinates with verified Indian manufacturing and farm supply partners.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <PrimaryButton tone="light" to="/request-a-quote">
              <IconText>Start a Sourcing Enquiry</IconText>
              <ArrowRight size={15} aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton tone="light-outline" to="/contact">
              <IconText>Contact Desk</IconText>
              <ArrowUpRight size={15} aria-hidden="true" />
            </SecondaryButton>
            <SecondaryButton
              tone="light-outline"
              href={HERO_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              <IconText icon={MessageCircle} iconSize={15}>
                WhatsApp
              </IconText>
            </SecondaryButton>
          </div>
        </div>
      </section>

      <QuoteModal product={quoteProduct} onClose={() => setQuoteProduct(null)} />
    </>
  );
}
