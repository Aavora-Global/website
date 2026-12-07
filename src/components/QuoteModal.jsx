import { useEffect } from "react";
import { X } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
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
        <p className="modal-sub">
          {product.category}
          {product.sourceBrand ? ` · Curated from ${product.sourceBrand}` : ""}
        </p>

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
