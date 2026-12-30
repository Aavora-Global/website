import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { BrandShowcasePanel } from "../components/BrandLogo";

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Aavora Global | Indian Export & Sourcing Company"
        description="Aavora Global is a Jodhpur, India-based international sourcing and export house spanning Aavora Luxury (furniture & brass handicrafts) and Aavora Essentials (spices, fresh vegetables & agri commodities)."
        path="/about"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">Jodhpur, Rajasthan, India</p>
          <h1>About Aavora Global</h1>
          <p>
            An India-based export and sourcing partner uniting handcrafted luxury
            interiors and agricultural commodities for global buyers.
          </p>
        </div>
      </section>

      <section className="about-section section-pad">
        <BrandShowcasePanel />
        <div className="about-copy">
          <p className="eyebrow">Who We Are</p>
          <h2>Connecting global importers with India&apos;s craft and agricultural supply networks.</h2>
          <div className="about-body">
            <p>
              Aavora Global operates from Jodhpur, Rajasthan across two structured
              export divisions: <strong>Aavora Luxury</strong> (solid wood furniture,
              bone inlay, brass statues, home décor, lighting, and architectural hardware)
              and <strong>Aavora Essentials</strong> (fresh vegetables, whole and ground
              spices, pulses, rice, and oilseeds).
            </p>
            <p>
              Working cleanly as an independent sourcing and export intermediary rather
              than claiming ownership of third-party factories, we focus on verified
              specification clarity, realistic order scaling, and dependable B2B
              coordination.
            </p>
            <p>
              Whether serving interior designers seeking a single statement table, brass
              importers booking multi-category sculptures and hardware, or food wholesalers
              importing spice and vegetable containers, every requirement starts with
              verified availability and clear export terms.
            </p>
          </div>
          <div className="inline-actions">
            <Link className="button button-dark" to="/catalogue">
              Explore Luxury Collections <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="button button-forest" to="/essentials">
              Explore Essentials Exports <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="button button-forest-outline" to="/contact">
              Contact Trade Desk <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="why-section section-pad" style={{ paddingTop: "40px" }}>
        <div className="editorial-cards-grid">
          <article className="editorial-info-card">
            <span className="editorial-card-num">01</span>
            <h3>Transparent Positioning</h3>
            <p>
              We clearly distinguish between Aavora Global as a sourcing intermediary
              and the independent Indian furniture brands and suppliers featured in
              our curated digital showroom.
            </p>
          </article>
          <article className="editorial-info-card">
            <span className="editorial-card-num">02</span>
            <h3>Verified Product Details</h3>
            <p>
              Every product entry displays only source-verified materials, dimensions,
              finishes, and original photography—omitting unconfirmed specifications
              rather than inventing details.
            </p>
          </article>
          <article className="editorial-info-card">
            <span className="editorial-card-num">03</span>
            <h3>International Buyer Focus</h3>
            <p>
              Designed for buyers in the UAE, UK, USA, Europe, and global markets
              seeking organized sourcing communication and custom requirement review.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
