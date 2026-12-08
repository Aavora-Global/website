import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import SeoHead from "../components/SeoHead";
import ProductCard from "../components/ProductCard";
import QuoteModal from "../components/QuoteModal";
import { WHATSAPP_BASE_URL } from "../components/EnquiryForm";
import { getProductBySlug, getSimilarProducts } from "../data/catalogue";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quoteProduct, setQuoteProduct] = useState(null);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [slug]);

  if (!product) {
    return (
      <>
        <SeoHead
          title="Product Not Found"
          description="The requested furniture piece could not be found in the Aavora Global digital catalogue."
          path={`/catalogue/${slug || ""}`}
        />
        <section className="section-pad empty-catalogue-state">
          <p className="eyebrow">Catalogue Lookup</p>
          <h1>Product Not Found</h1>
          <p>
            This item may have moved or been updated. Explore our active curated showroom
            to find similar pieces.
          </p>
          <Link className="button button-dark" to="/catalogue">
            <ArrowLeft size={15} aria-hidden="true" /> Return to Catalogue
          </Link>
        </section>
      </>
    );
  }

  const gallery = product.images?.length
    ? product.images
    : ["/images/products/vesper-sofa/01.webp"];
  const mainImage = gallery[activeImageIndex] || gallery[0];
  const similarProducts = getSimilarProducts(product, 4);
  const productUrl = `https://aavoraglobal.in/catalogue/${product.slug}`;
  const whatsappHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hello Aavora Global, I would like to request sourcing information for "${product.name}" (${productUrl}).`,
  )}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    image: gallery.map((img) => `https://aavoraglobal.in${img}`),
    material: product.material || undefined,
    brand: {
      "@type": "Brand",
      name: product.sourceBrand || "Aavora Global",
    },
    url: productUrl,
  };

  return (
    <>
      <SeoHead
        title={`${product.name} — ${product.category}`}
        description={product.description}
        path={`/catalogue/${product.slug}`}
        image={mainImage}
        jsonLd={productJsonLd}
      />

      <section className="pdp-section section-pad-compact">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/catalogue">Catalogue</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/catalogue?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pdp-grid">
          {/* Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-main-image">
              <img
                src={mainImage}
                alt={`${product.name} — primary view`}
              />
            </div>

            {gallery.length > 1 && (
              <div className="pdp-thumbs" role="list" aria-label="Additional views">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    className={`pdp-thumb-btn${idx === activeImageIndex ? " is-active" : ""}`}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    aria-pressed={idx === activeImageIndex}
                  >
                    <img src={imgSrc} alt={`${product.name} view ${idx + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="pdp-info">
            <p className="eyebrow" style={{ marginBottom: "10px" }}>
              {product.category}
              {product.subcategory ? ` · ${product.subcategory}` : ""}
            </p>
            <h1 className="pdp-title">{product.name}</h1>

            <p className="pdp-description">{product.description}</p>

            <div className="pdp-specs-card">
              <h2>Verified Product Specifications</h2>
              <dl className="pdp-spec-list">
                <div>
                  <dt>Category</dt>
                  <dd>{product.category}</dd>
                </div>
                {product.material && (
                  <div>
                    <dt>Material</dt>
                    <dd>{product.material}</dd>
                  </div>
                )}
                {product.finish && (
                  <div>
                    <dt>Finish / Colour</dt>
                    <dd>{product.finish}</dd>
                  </div>
                )}
                {product.dimensions && (
                  <div>
                    <dt>Dimensions</dt>
                    <dd>{product.dimensions}</dd>
                  </div>
                )}
                <div>
                  <dt>Availability Status</dt>
                  <dd>
                    {/(bone|mother of pearl|mop)/i.test(product.material || "")
                      ? "Made to order"
                      : "Availability to be confirmed"}
                  </dd>
                </div>
                <div>
                  <dt>Reference ID</dt>
                  <dd>{product.id.toUpperCase()}</dd>
                </div>
              </dl>
            </div>

            <p className="pdp-commercial-note">
              Pricing, order quantities, and commercial terms are discussed individually
              according to specifications and project requirements.
            </p>

            <div className="pdp-actions">
              <button
                type="button"
                className="button button-dark"
                onClick={() => setQuoteProduct(product)}
              >
                Request a Quote <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <a
                className="button button-forest"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="similar-section section-pad-compact">
          <div className="section-heading" style={{ marginBottom: "32px" }}>
            <div>
              <p className="eyebrow">Related Pieces</p>
              <h2>Similar curated designs</h2>
            </div>
            <Link
              className="text-link"
              to={`/catalogue?category=${encodeURIComponent(product.category)}`}
            >
              View all in {product.category} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="products-grid">
            {similarProducts.map((sim) => (
              <ProductCard key={sim.id} product={sim} onEnquire={setQuoteProduct} />
            ))}
          </div>
        </section>
      )}

      <QuoteModal product={quoteProduct} onClose={() => setQuoteProduct(null)} />
    </>
  );
}
