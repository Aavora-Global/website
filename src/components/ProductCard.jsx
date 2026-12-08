import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { IconText } from "./ui";

export default function ProductCard({ product, onEnquire, priority = false }) {
  const primaryImg = product.images?.[0] || "/images/products/vesper-sofa/01.webp";

  return (
    <article className="product-card">
      <Link
        to={`/catalogue/${product.slug}`}
        className="product-card-media"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={primaryImg}
          alt={`${product.name} — ${product.category}`}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
        />
        <span className="product-card-badge">{product.category}</span>
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{product.subcategory || product.category}</span>
          {product.aavoraRef && (
            <span className="product-ref-tag">{product.aavoraRef}</span>
          )}
        </div>

        <h3 className="product-card-title">
          <Link to={`/catalogue/${product.slug}`}>{product.name}</Link>
        </h3>

        {product.material && (
          <p className="product-card-material">
            <strong>Material:</strong> {product.material}
          </p>
        )}

        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-actions">
          <Link to={`/catalogue/${product.slug}`} className="card-btn-secondary">
            <IconText>
              View Details
            </IconText>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="card-btn-primary"
            onClick={() => onEnquire(product)}
          >
            <IconText>
              Request Enquiry
            </IconText>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
