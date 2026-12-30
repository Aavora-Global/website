import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, MessageCircle } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import { EXPORT_GUIDES } from "../data/seoContent";
import { SITE_URL } from "../data/seoConfig";

export default function GuidesPage() {
  const { slug } = useParams();

  if (slug) {
    const article = EXPORT_GUIDES.find((g) => g.slug === slug);
    if (!article) {
      return (
        <section className="section-pad empty-catalogue-state">
          <SeoHead title="Guide Not Found | Aavora Global" description="Requested export guide not found." path="/guides" />
          <h1>Guide not found</h1>
          <Link className="button button-dark" to="/guides">
            View All Sourcing Guides
          </Link>
        </section>
      );
    }

    const articleSchema = {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      url: `${SITE_URL}${article.path}`,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    };

    const otherGuides = EXPORT_GUIDES.filter((g) => g.slug !== slug).slice(0, 3);

    return (
      <div className="luxury-division-wrap">
        <SeoHead
          title={article.title}
          description={article.metaDescription}
          path={article.path}
          breadcrumbs={[
            { name: "Home", path: "/" },
            { name: "Buyer Guides", path: "/guides" },
            { name: article.headline, path: article.path },
          ]}
          jsonLd={articleSchema}
        />

        <nav className="seo-breadcrumb-bar is-lux" aria-label="Breadcrumb">
          <div className="seo-breadcrumb-inner">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/guides">Importer Sourcing Guides</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">{article.headline}</span>
          </div>
        </nav>

        <article className="section-pad seo-guide-article">
          <div className="seo-article-container">
            <Link className="text-link seo-back-guides" to="/guides">
              <ArrowLeft size={14} aria-hidden="true" /> Back to All Sourcing Guides
            </Link>
            <p className="eyebrow">{article.category} · {article.readTime}</p>
            <h1>{article.headline}</h1>
            <p className="seo-article-lead">{article.intro}</p>

            <div className="seo-article-sections">
              {article.sections.map((s) => (
                <section key={s.heading} className="seo-article-block">
                  <h2>{s.heading}</h2>
                  <p>{s.body}</p>
                </section>
              ))}
            </div>

            <div className="seo-article-cta-box">
              <div>
                <h3>Ready to Discuss Your Requirement?</h3>
                <p>Connect directly with Aavora Global in Jodhpur for transparent India sourcing support.</p>
              </div>
              <div className="seo-hub-actions">
                <Link className="button button-dark" to={article.relatedTo}>
                  <span>{article.relatedLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  className="button button-forest"
                  href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                    `Hello Aavora Global, I just read "${article.headline}" and would like to discuss an order.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp: +91 7300792827</span>
                </a>
              </div>
            </div>

            <aside className="seo-more-guides">
              <h3>Further Reading for International Buyers</h3>
              <div className="seo-guides-mini-grid">
                {otherGuides.map((g) => (
                  <Link key={g.slug} to={g.path} className="seo-guide-mini-card">
                    <span className="seo-guide-cat">{g.category}</span>
                    <strong>{g.headline}</strong>
                    <span className="text-link">Read Guide <ArrowRight size={13} /></span>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="luxury-division-wrap">
      <SeoHead
        title="Importer Sourcing Guides — Furniture, Brass, Spices & Produce from India"
        description="Original B2B sourcing guides covering how to import Indian furniture, brass handicrafts, whole and ground spices, fresh vegetables, export compliance, and supplier vetting."
        path="/guides"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Importer Sourcing Guides", path: "/guides" },
        ]}
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow">INTERNATIONAL BUYER RESOURCE DESK</p>
          <h1>How to Source Products from India</h1>
          <p>
            Practical guides built for importers, wholesalers, retailers, interior designers, and food-service buyers evaluating Indian craft, furniture, spice, and produce supply chains.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="seo-hub-container">
          <div className="seo-guides-grid">
            {EXPORT_GUIDES.map((g) => (
              <article key={g.slug} className="seo-guide-card">
                <div className="seo-guide-meta">
                  <BookOpen size={14} aria-hidden="true" />
                  <span>{g.category}</span>
                </div>
                <h2>{g.headline}</h2>
                <p>{g.intro}</p>
                <div className="seo-guide-footer">
                  <span>{g.readTime}</span>
                  <Link className="text-link" to={g.path}>
                    Read Sourcing Guide <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
