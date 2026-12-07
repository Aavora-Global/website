import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SeoHead from "../components/SeoHead";

const SOLUTIONS = [
  {
    number: "01",
    title: "Furniture Sourcing from India",
    description:
      "Direct access to curated solid wood, rattan, upholstered, and handcrafted inlay furniture collections sourced from Indian suppliers.",
  },
  {
    number: "02",
    title: "Residential Furniture Selection",
    description:
      "Living room seating, beds, wardrobes, dining tables, and occasional accents suited for private homes, villas, and residential developments.",
  },
  {
    number: "03",
    title: "Hospitality & Hotel Furniture",
    description:
      "Bar cabinets, drinks carts, bar counters, lounge chairs, and bedroom furniture pieces aligned with hospitality and boutique resort briefs.",
  },
  {
    number: "04",
    title: "Commercial Furniture",
    description:
      "Executive study desks, bookcases, reception consoles, and architectural storage cabinetry for office and commercial interiors.",
  },
  {
    number: "05",
    title: "Custom Furniture Requirements",
    description:
      "Discuss dimensional adaptations, material combinations, upholstery fabrics, and finish preferences with relevant suppliers.",
  },
  {
    number: "06",
    title: "Buyer-Specific Catalogue Preparation",
    description:
      "Tailored product selections and specification sheets prepared for your target market, project room schedule, or retail assortment.",
  },
  {
    number: "07",
    title: "Supplier Coordination",
    description:
      "Structured communication between international buyers and Indian furniture suppliers from initial enquiry through specification confirmation.",
  },
];

const TIMELINE = [
  {
    step: "Step 01",
    title: "Share Your Brief",
    detail: "Outline target categories, reference designs, dimensions, quantities, and destination country.",
  },
  {
    step: "Step 02",
    title: "Curated Shortlist",
    detail: "Aavora Global prepares a relevant selection from source-verified collections or custom options.",
  },
  {
    step: "Step 03",
    title: "Specification Alignment",
    detail: "Discuss material choices, finishes, dimensions, and supplier feasibility.",
  },
  {
    step: "Step 04",
    title: "Commercial Quotation",
    detail: "Review supplier-confirmed commercial terms, timelines, and next steps.",
  },
];

export default function SourcingSolutionsPage() {
  return (
    <>
      <SeoHead
        title="Sourcing Solutions"
        description="Project-based furniture sourcing from India for residential, hospitality, commercial, and retail buyers — coordinated from Jodhpur, Rajasthan."
        path="/sourcing-solutions"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">Project-Based Sourcing</p>
          <h1>Sourcing Solutions</h1>
          <p>
            Structured furniture discovery, custom requirement discussions, and supplier
            coordination connecting international buyers with Indian furniture suppliers.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Capabilities &amp; Scope</p>
            <h2>How Aavora supports your sourcing brief.</h2>
          </div>
          <Link className="button button-dark" to="/contact">
            Share Your Furniture Requirements <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="editorial-cards-grid">
          {SOLUTIONS.map((sol) => (
            <article className="editorial-info-card" key={sol.number}>
              <span className="editorial-card-num">{sol.number}</span>
              <h3>{sol.title}</h3>
              <p>{sol.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="timeline-section section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Process Timeline</p>
            <h2>From initial brief to supplier coordination.</h2>
          </div>
        </div>

        <div className="timeline-grid">
          {TIMELINE.map((item) => (
            <div className="timeline-card" key={item.step}>
              <span className="timeline-step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="collections-bottom-cta" style={{ marginTop: "48px" }}>
          <Link className="button button-forest" to="/contact">
            Share Your Furniture Requirements <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link className="button button-forest-outline" to="/catalogue">
            Browse Product Catalogue
          </Link>
        </div>
      </section>
    </>
  );
}
