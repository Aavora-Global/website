import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { BrandShowcasePanel } from "../components/BrandLogo";

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Aavora Global"
        description="Aavora Global is an India-based furniture sourcing and trade business in Jodhpur, Rajasthan, connecting international buyers with Indian furniture sourcing opportunities."
        path="/about"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">Jodhpur, Rajasthan, India</p>
          <h1>About Aavora Global</h1>
          <p>
            An India-based furniture sourcing and trade intermediary focused on
            curated product discovery and buyer-specific requirements.
          </p>
        </div>
      </section>

      <section className="about-section section-pad">
        <BrandShowcasePanel />
        <div className="about-copy">
          <p className="eyebrow">Who We Are</p>
          <h2>Bridging international buyers and India&apos;s furniture ecosystem.</h2>
          <div className="about-body">
            <p>
              Aavora Global is an India-based furniture sourcing and trade business
              connecting international buyers with furniture sourcing opportunities
              across India&apos;s furniture ecosystem.
            </p>
            <p>
              Located in Jodhpur, Rajasthan—a prominent Indian furniture and handicraft
              hub—we work as an independent sourcing intermediary rather than claiming
              factory ownership over third-party collections.
            </p>
            <p>
              Our work centers on curated product discovery, accurate specification
              presentation, custom requirement discussions, and preparing tailored
              product selections for importers, wholesalers, retailers, interior
              designers, architects, and hospitality buyers.
            </p>
          </div>
          <div className="inline-actions">
            <Link className="button button-dark" to="/catalogue">
              Explore Product Catalogue <ArrowRight size={15} aria-hidden="true" />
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
