import { ArrowRight, Building2, Download, FileSpreadsheet, MessageCircle, PackageCheck } from "lucide-react";
import SeoHead from "../components/SeoHead";
import TradeEnquiryForm from "../components/TradeEnquiryForm";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";

export default function ProjectSourcingPage() {
  return (
    <>
      <SeoHead
        title="Hospitality & Residential Project Sourcing India — BOQ & FF&E"
        description="Coordinate multi-room villa, hotel, restaurant and commercial FF&E furniture sourcing from India. Upload your BOQ or room schedule to request a project quotation."
        path="/project-sourcing"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">HOTELS · VILLAS · RESTAURANTS · COMMERCIAL INTERIORS</p>
          <h1>Structured Project &amp; BOQ Sourcing from India</h1>
          <p>
            Coordinating multi-category furniture assortments across dining rooms, suites,
            guest bedrooms, reception lobbies, and majlis spaces for interior contractors,
            FF&amp;E procurement firms, and property owners.
          </p>
          <div className="inline-actions">
            <a className="button button-forest" href="#project-boq-form">
              Upload BOQ / Schedule <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a className="button button-dark" href="/catalogues/aavora-designer-trade-collection.pdf" download>
              Download Designer Trade PDF <Download size={15} aria-hidden="true" />
            </a>
            <a
              className="button button-forest-outline"
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                "Hello Aavora Global, we would like to share a residential or hospitality project schedule for sourcing from India.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp Project Desk
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad-compact" style={{ background: "var(--surface)", borderBottom: "1px solid rgba(36, 35, 31, 0.08)" }}>
        <div className="saudi-compliance-grid">
          <article className="editorial-info-card">
            <Building2 size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Multi-Space Room Packages</h3>
            <p>
              Pair solid wood dining tables, architectural sofas, inlay lobby consoles, accent drums,
              mirrors, desks, and hotel bedside tables under one organized brief.
            </p>
          </article>
          <article className="editorial-info-card">
            <FileSpreadsheet size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>BOQ &amp; Specification Matching</h3>
            <p>
              Upload room schedules or tender PDFs so our team evaluates material options, custom
              dimensions, and supplier capability line by line before quoting.
            </p>
          </article>
          <article className="editorial-info-card">
            <PackageCheck size={18} style={{ color: "var(--forest)", marginBottom: "12px" }} aria-hidden="true" />
            <h3>Logistics &amp; Conformity Readiness</h3>
            <p>
              Review consolidated LCL/FCL container planning, protective ISPM-15 crating, and
              destination customs requirements (ZATCA / SABER / CITES / Vriksh where applicable) early.
            </p>
          </article>
        </div>
      </section>

      <section id="project-boq-form" className="contact-section section-pad">
        <div className="contact-intro">
          <p className="eyebrow">PROJECT PROCUREMENT INTAKE</p>
          <h2>Submit Your BOQ or Project Schedule</h2>
          <p>
            Supported for hotels, private villas, restaurants, serviced apartments, and retail
            showrooms. Attach drawings, PDF BOQs, or room moodboards below.
          </p>
        </div>
        <div className="contact-form-wrap">
          <TradeEnquiryForm
            defaultBuyerType="Hospitality procurement"
            defaultInterest="Project sourcing"
            defaultQuantity="Project / BOQ"
            submitLabel="Submit Project Sourcing Brief"
            formContext="Project Sourcing / BOQ"
          />
        </div>
      </section>
    </>
  );
}
