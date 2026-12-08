import { useEffect, useState } from "react";
import { ArrowDownRight, MessageCircle, X } from "lucide-react";
import { WHATSAPP_BASE_URL } from "./EnquiryForm";

export default function SaudiTableModal({ product, onClose, onRequestQuotation }) {
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
    if (!product) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  const images = product.images?.length ? product.images : [];
  const mainSrc = images[activeImg] || images[0] || "";
  const waText = `Hello Aavora Global, I would like sourcing information for "${product.name}" (${product.category}) from the Saudi Table Collection (https://aavoraglobal.in/saudi-tables).`;
  const waHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(waText)}`;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saudi-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel modal-panel-wide">
        <button
          className="dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close table details"
        >
          <X size={20} />
        </button>

        <div className="saudi-modal-grid">
          <div className="saudi-modal-media">
            {mainSrc && (
              <div className="saudi-modal-main-img">
                <img src={mainSrc} alt={`${product.name} — ${product.category}`} />
              </div>
            )}
            {images.length > 1 && (
              <div className="pdp-thumbs">
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    className={`pdp-thumb-btn${idx === activeImg ? " is-active" : ""}`}
                    onClick={() => setActiveImg(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                  >
                    <img src={src} alt={`${product.name} angle ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="saudi-modal-info">
            <p className="eyebrow" style={{ marginBottom: "8px" }}>
              {product.category} · {product.shape}
            </p>
            <h2 id="saudi-modal-title" className="modal-title" style={{ marginBottom: "14px" }}>
              {product.name}
            </h2>
            <p className="pdp-description" style={{ marginBottom: "18px" }}>
              {product.description}
            </p>

            <div className="pdp-specs-card" style={{ padding: "18px", marginBottom: "16px" }}>
              <h2>Verified Specifications</h2>
              <dl className="pdp-spec-list">
                {product.material && (
                  <div>
                    <dt>Material</dt>
                    <dd>{product.material}</dd>
                  </div>
                )}
                {product.dimensions && (
                  <div>
                    <dt>Dimensions</dt>
                    <dd>{product.dimensions}</dd>
                  </div>
                )}
                {product.finish && (
                  <div>
                    <dt>Finish / Colour</dt>
                    <dd>{product.finish}</dd>
                  </div>
                )}
                {product.construction && (
                  <div>
                    <dt>Construction</dt>
                    <dd>{product.construction}</dd>
                  </div>
                )}
                {product.variations && (
                  <div>
                    <dt>Variations</dt>
                    <dd>{product.variations}</dd>
                  </div>
                )}
                {product.application && (
                  <div>
                    <dt>Suggested Use</dt>
                    <dd>{product.application}</dd>
                  </div>
                )}
              </dl>
            </div>

            <p className="pdp-commercial-note" style={{ marginBottom: "18px" }}>
              Availability and specifications can be confirmed for your requirement.
              Pricing, MOQ, finish samples, and packaging options are shared per enquiry.
              Reference ID: {product.aavoraRef || product.id.toUpperCase()}.
            </p>

            <div className="pdp-actions">
              <button
                type="button"
                className="button button-dark"
                onClick={() => onRequestQuotation(product)}
              >
                Request Quotation <ArrowDownRight size={15} aria-hidden="true" />
              </button>
              <a
                className="button button-forest"
                href={waHref}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
