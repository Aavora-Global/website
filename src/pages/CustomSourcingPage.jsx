import { ArrowRight, Compass, MessageCircle, Ruler, ShieldCheck } from "lucide-react";
import SeoHead from "../components/SeoHead";
import TradeEnquiryForm from "../components/TradeEnquiryForm";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";

export default function CustomSourcingPage() {
  return (
    <>
      <SeoHead
        title="Custom Furniture Sourcing India — Bespoke Dimensions & Craft"
        description="Submit a photograph, sketch, or drawing to source bespoke bone inlay, mother-of-pearl, or solid wood furniture from India through Aavora Global."
        path="/custom-sourcing"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">CUSTOM &amp; BESPOKE SOURCING</p>
          <h1>From Photograph or Sketch to Verified Indian Source</h1>
          <p>
            Need a specific console length, oval dining proportion, custom bone-inlay colourway,
            or solid timber finish? Share your reference image or drawing and let our Jodhpur
            sourcing desk evaluate supplier feasibility.
          </p>
          <div className="inline-actions">
            <a className="button button-forest" href="#custom-brief-form">
              Submit Reference or Drawing <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              className="button button-forest-outline"
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                "Hello Aavora Global, I would like to discuss custom furniture sourcing from India.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp Custom Desk
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad-compact" style={{ background: "var(--surface)", borderBottom: "1px solid rgba(36, 35, 31, 0.08)" }}>
        <div className="saudi-compliance-grid">
          <article className="editorial-info-card">
            <Compass size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Reference Discovery</h3>
            <p>
              Upload reference images, Pinterest pulls, architectural elevations, or moodboards so we
              can identify capable Indian workshops across Jodhpur, Jaipur, and Udaipur.
            </p>
          </article>
          <article className="editorial-info-card">
            <Ruler size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Dimensions &amp; Finish Review</h3>
            <p>
              Specify target L × W × H measurements, wood stain tones, resin inlay ground colours,
              stone tops, or metal hardware finishes subject to technical confirmation.
            </p>
          </article>
          <article className="editorial-info-card">
            <ShieldCheck size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Honest Feasibility Checks</h3>
            <p>
              We confirm true workshop capability, realistic production lead times, packaging/crating
              cost, and origin documentation before you commit to sampling or production.
            </p>
          </article>
        </div>
      </section>

      <section id="custom-brief-form" className="contact-section section-pad">
        <div className="contact-intro">
          <p className="eyebrow">BESPOKE SOURCING INTAKE</p>
          <h2>Share Your Reference Brief</h2>
          <p>
            Attach an image, sketch, or PDF specification alongside target dimensions and
            destination details. Suitable for single custom pieces or bespoke small runs.
          </p>
        </div>
        <div className="contact-form-wrap">
          <TradeEnquiryForm
            defaultInterest="Custom furniture"
            defaultQuantity="One piece"
            submitLabel="Request Custom Source Evaluation"
            formContext="Custom Sourcing Request"
          />
        </div>
      </section>
    </>
  );
}
