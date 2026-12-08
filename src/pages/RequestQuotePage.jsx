import { useSearchParams } from "react-router-dom";
import { Layers3, MessageCircle, Package, Sparkles } from "lucide-react";
import SeoHead from "../components/SeoHead";
import TradeEnquiryForm from "../components/TradeEnquiryForm";
import { WHATSAPP_BASE_URL, WHATSAPP_NUMBER_DISPLAY } from "../components/EnquiryForm";

export default function RequestQuotePage() {
  const [params] = useSearchParams();
  const productParam = params.get("product") || "";
  const interestParam = params.get("interest") || "Bone inlay";
  const quantityParam = params.get("quantity") || "One piece";
  const kindParam = params.get("kind") || "";

  return (
    <>
      <SeoHead
        title="Request a Quote — Single Piece, Small Batch & Project Sourcing | Aavora Global"
        description="Submit an international furniture sourcing enquiry to Aavora Global for single-piece statement furniture, 2–20 unit small-batch selections, or full villa and hotel projects."
        path="/request-a-quote"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">AAVORA GLOBAL · INTERNATIONAL TRADE QUOTATION DESK</p>
          <h1>Request a Sourcing Quotation</h1>
          <p>
            Whether you need a quotation for one handcrafted bone-inlay console, a 2–5 piece
            studio selection, or a multi-room project schedule, share your specifications below.
          </p>
        </div>
      </section>

      <section className="section-pad-compact" style={{ background: "var(--surface)", borderBottom: "1px solid rgba(36, 35, 31, 0.08)" }}>
        <div className="saudi-compliance-grid">
          <article className="editorial-info-card">
            <Sparkles size={18} style={{ color: "var(--forest)", marginBottom: "10px" }} aria-hidden="true" />
            <h3>Model A — Single Piece</h3>
            <p>Request pricing, shipping estimate, or custom finish for one individual focal table, mirror, or cabinet.</p>
          </article>
          <article className="editorial-info-card">
            <Package size={18} style={{ color: "var(--forest)", marginBottom: "10px" }} aria-hidden="true" />
            <h3>Model B — Small Batch (2–20)</h3>
            <p>Source curated studio runs, hospitality suite pairs, or mixed showroom selections without container minimums.</p>
          </article>
          <article className="editorial-info-card">
            <Layers3 size={18} style={{ color: "var(--forest)", marginBottom: "10px" }} aria-hidden="true" />
            <h3>Model C — Project &amp; Wholesale</h3>
            <p>Upload room schedules or BOQs for villas, hotels, restaurants, and retail assortments.</p>
          </article>
        </div>
      </section>

      <section className="contact-section section-pad">
        <div className="contact-intro">
          <p className="eyebrow">STRUCTURED QUOTATION FORM</p>
          <h2>Share Product &amp; Delivery Details</h2>
          <p>
            Our Jodhpur sourcing desk reviews product availability, finish options, crating
            requirements, and destination shipping before confirming pricing.
          </p>
          <div className="contact-wa-cta" style={{ marginTop: "22px" }}>
            <a className="button button-forest" href={WHATSAPP_BASE_URL} target="_blank" rel="noreferrer">
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp {WHATSAPP_NUMBER_DISPLAY}
            </a>
          </div>
        </div>

        <div className="contact-form-wrap">
          <TradeEnquiryForm
            defaultInterest={interestParam}
            defaultQuantity={quantityParam}
            defaultProductRef={productParam}
            defaultRequestKind={kindParam}
            submitLabel="Submit Sourcing Quotation Request"
            formContext="Request a Quote Page"
          />
        </div>
      </section>
    </>
  );
}
