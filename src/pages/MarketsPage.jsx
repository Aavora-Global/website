import { Link } from "react-router-dom";
import { ArrowRight, Globe2, MessageCircle } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import { INTERNATIONAL_MARKETS } from "../data/seoContent";
import { SITE_URL } from "../data/seoConfig";

export default function MarketsPage() {
  const schema = {
    "@type": "CollectionPage",
    name: "International Export Markets Served by Aavora Global",
    url: `${SITE_URL}/markets`,
    description:
      "International B2B export corridors served from India by Aavora Global across UAE, Saudi Arabia, Qatar, UK, Europe, North America, Australia, and Singapore.",
  };

  return (
    <div className="luxury-division-wrap">
      <SeoHead
        title="International Export Markets — UAE, Saudi Arabia, UK, EU & Global Shipping"
        description="Explore regional shipping corridors, lighting & compliance alignments, and product demand across UAE, Saudi Arabia, Qatar, UK, Europe, North America, Australia & Singapore."
        path="/markets"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Export Markets", path: "/markets" },
        ]}
        jsonLd={schema}
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow">GLOBAL B2B CORRIDORS</p>
          <h1>Exporting from India to Global Markets</h1>
          <p>
            Coordinating ocean LCL/FCL, reefer produce containers, and air freight from Indian ports cleanly tailored to regional importer expectations.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="seo-hub-container">
          <div className="seo-markets-grid">
            {INTERNATIONAL_MARKETS.map((m) => (
              <article key={m.region} className="seo-market-card">
                <div className="seo-market-top">
                  <Globe2 size={17} aria-hidden="true" />
                  <span>{m.divisions}</span>
                </div>
                <h2>{m.region}</h2>
                <p className="seo-market-lane"><strong>Freight Lanes:</strong> {m.corridor}</p>
                <p>{m.summary}</p>
                <p className="seo-market-notes"><strong>Regional Alignment:</strong> {m.notes}</p>
              </article>
            ))}
          </div>

          <div className="seo-article-cta-box" style={{ marginTop: "40px" }}>
            <div>
              <h3>Explore Export Divisions or Start Your Brief</h3>
              <p>Connect directly with Aavora Global for FOB Indian Port, CIF, or CFR destination planning.</p>
            </div>
            <div className="seo-hub-actions">
              <Link className="button button-dark" to="/furniture-export">
                Furniture Export <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link className="button button-forest" to="/spices-export">
                Spices Export <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <a
                className="button button-forest-outline"
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                  "Hello Aavora Global, I'd like export information for my destination market.",
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
