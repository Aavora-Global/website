import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Compass, Download, Layers3, MessageCircle, Ruler, Sparkles } from "lucide-react";
import SeoHead from "../components/SeoHead";
import TradeEnquiryForm from "../components/TradeEnquiryForm";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";

const DESIGNER_SUPPORT_PILLARS = [
  { title: "Single Statement Piece Sourcing", text: "Source a single hero console, coffee table, inlay chest, or mirror for an interior scheme without minimum container thresholds." },
  { title: "Moodboard & Reference Discovery", text: "Share moodboards, reference photographs, or spatial styles and receive matched options from Indian furniture and craft sources." },
  { title: "Custom Dimensions & Finish Enquiries", text: "Request non-standard table lengths, cabinet depths, timber stains, or resin inlay background palettes subject to feasibility." },
  { title: "Dedicated Product Research", text: "Save studio sourcing hours while our Jodhpur team shortlists vetted silhouettes across multiple workshops and suppliers." },
  { title: "Indian Artisan & Craft Access", text: "Connect directly with Jodhpur timber joinery, carved metalwork, bone inlay, and mother-of-pearl craft networks." },
  { title: "Small-Batch & Room Suites", text: "Order 2–5 or 6–20 cohesive pieces for boutique hospitality lounges, executive suites, and multi-room residences." },
  { title: "Specification Coordination", text: "Receive structured specification summaries, construction clarifications, and surface finish details for client sign-off." },
  { title: "Streamlined Supplier Communication", text: "One single India-based trade desk handling workshop queries, progress alignment, and commercial clarifications." },
  { title: "Export Coordination Where Agreed", text: "Coordinate protective crating, air courier/cargo, LCL sea freight, or buyer-nominated forwarder handoffs when requested." },
];

export default function DesignersPage() {
  return (
    <>
      <SeoHead
        title="Furniture Sourcing for Interior Designers — For Designers"
        description="Aavora Global is the India-based sourcing partner behind interior designers, architects and FF&E studios for single-piece statement furniture, moodboard sourcing, custom finishes and small-batch projects."
        path="/designers"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">FOR INTERIOR DESIGNERS, ARCHITECTS &amp; FF&amp;E STUDIOS</p>
          <h1>A Sourcing Partner Behind Your Design Vision</h1>
          <p>
            From sourcing a single bone-inlay console for a private residence to coordinating
            room-by-room timber furniture for a boutique hotel, Aavora Global connects
            international design professionals with India&apos;s artisan and manufacturing ecosystem.
          </p>
          <div className="inline-actions">
            <a className="button button-forest" href="#designer-brief-form">
              Submit Your Design Requirement <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a className="button button-dark" href="/catalogues/aavora-designer-trade-collection.pdf" download>
              Download Designer Trade PDF <Download size={15} aria-hidden="true" />
            </a>
            <a
              className="button button-forest-outline"
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                "Hello Aavora Global, I am an interior designer/architect interested in registering our studio and discussing a sourcing brief.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp Trade Desk
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad-compact" style={{ background: "var(--surface)", borderBottom: "1px solid rgba(36, 35, 31, 0.08)" }}>
        <div className="section-heading" style={{ marginBottom: "28px" }}>
          <div>
            <p className="eyebrow">HOW WE SUPPORT STUDIOS</p>
            <h2>Nine Ways We Coordinate Your Sourcing Brief</h2>
          </div>
          <Link className="text-link" to="/collections/bone-inlay">
            Browse Bone Inlay &amp; Statement Craft <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="saudi-compliance-grid">
          {DESIGNER_SUPPORT_PILLARS.map((item, idx) => (
            <article className="editorial-info-card" key={item.title}>
              <span className="editorial-card-num">0{idx + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad-compact" style={{ borderBottom: "1px solid rgba(36, 35, 31, 0.08)" }}>
        <div className="section-heading" style={{ marginBottom: "24px" }}>
          <div>
            <p className="eyebrow">DESIGNER TRADE PROGRAMME</p>
            <h2>Studio Registration &amp; Private Trade Terms</h2>
          </div>
        </div>

        <div className="two-col-trade-grid">
          <div className="editorial-info-card">
            <Ruler size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>What Trade Registration Unlocks</h3>
            <p>
              Verified interior designers, architectural firms, and FF&amp;E consultancies may
              register their studio below to request specification sheets, finish/sample quotes,
              single-piece landed freight estimates, and tailored custom sourcing.
            </p>
          </div>
          <div className="editorial-info-card">
            <Sparkles size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Transparent Commercial Policy</h3>
            <p>
              Trade quotations and terms are prepared individually per project, quantity, and
              customization scope following studio review—rather than displaying blanket unverified
              discount percentages online.
            </p>
          </div>
          <div className="editorial-info-card">
            <Compass size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Studio Deliverables Accepted</h3>
            <p>
              Upload moodboards, inspiration photos, rough elevation sketches, CAD PDFs, or Bill
              of Quantities (BOQ) schedules directly via our studio intake form below.
            </p>
          </div>
          <div className="editorial-info-card">
            <Layers3 size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Direct Lookbooks Ready to Share</h3>
            <p>
              Download clean PDF presentations formatted for internal client boards across{" "}
              <a className="contact-link" href="/catalogues/aavora-bone-inlay-mother-of-pearl-collection.pdf" download>Bone Inlay &amp; MOP</a>{" "}
              and <a className="contact-link" href="/catalogues/aavora-designer-trade-collection.pdf" download>Designer Trade</a>.
            </p>
          </div>
        </div>
      </section>

      <section id="designer-brief-form" className="contact-section section-pad">
        <div className="contact-intro">
          <p className="eyebrow">STUDIO INTAKE &amp; REGISTRATION</p>
          <h2>Submit Your Design Requirement</h2>
          <p>
            Share your studio profile, shortlisted product URLs or names, room quantity,
            and attach your moodboard, sketch, drawing, or BOQ (up to 5 MB).
          </p>
          <ul className="clean-check-list">
            <li><CheckCircle2 size={14} aria-hidden="true" /> Single-piece hero sourcing supported</li>
            <li><CheckCircle2 size={14} aria-hidden="true" /> Small-batch (2–20 units) studio assortments</li>
            <li><CheckCircle2 size={14} aria-hidden="true" /> Private trade terms reviewed per studio</li>
          </ul>
        </div>

        <div className="contact-form-wrap">
          <TradeEnquiryForm
            defaultBuyerType="Interior designer"
            defaultInterest="Bone inlay"
            defaultQuantity="One piece"
            submitLabel="Submit Your Design Requirement"
            formContext="For Designers & Trade Registration"
          />
        </div>
      </section>
    </>
  );
}
