import { useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import EnquiryForm, { WHATSAPP_BASE_URL } from "./EnquiryForm";
import { getAppsScriptCategory } from "../data/catalogue";

export default function QuoteModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  const productUrl = `https://aavoraglobal.in/catalogue/${product.slug}`;
  const productWaHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hello Aavora Global, I'd like to enquire about ${product.name} (${
      product.aavoraRef || product.category
    }). URL: ${productUrl}`
  )}`;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          className="dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
        >
          <X size={20} />
        </button>

        <p className="eyebrow" style={{ marginBottom: "8px" }}>
          Request a Sourcing Quote
        </p>
        <h2 id="quote-modal-title" className="modal-title">
          {product.name}
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            marginBottom: "14px",
          }}
        >
          <p className="modal-sub" style={{ margin: 0 }}>
            {product.category}
            {product.aavoraRef ? ` · Ref: ${product.aavoraRef}` : ""}
          </p>
          <a
            className="button button-forest"
            style={{ minHeight: "36px", padding: "0 14px", fontSize: "0.72rem" }}
            href={productWaHref}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={14} aria-hidden="true" />
            WhatsApp on this Piece
          </a>
        </div>

        <EnquiryForm
          compact
          prefillProduct={product.name}
          prefillProductUrl={productUrl}
          defaultCategory={getAppsScriptCategory(product.category)}
        />
      </div>
    </div>
  );
}
