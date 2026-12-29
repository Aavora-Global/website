import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, Plus, X } from "lucide-react";
import {
  COMMON_COUNTRIES,
  createRequestId,
  enquiryEndpoint,
  isAppsScriptEndpoint,
  isAppsScriptResponseOrigin,
  WHATSAPP_BASE_URL,
} from "./EnquiryForm";
import { ESSENTIALS_ALL_PRODUCTS } from "../data/essentialsCatalog";
import { BRASS_STATUES_CATALOG, LUXURY_FURNITURE_CATEGORIES } from "../data/brassCatalog";

const PACKAGING_OPTIONS = [
  "1 kg Retail / Food-Grade Pouch",
  "5 kg Carton / Barrier Pack",
  "10 kg Export Box / Mesh Bag",
  "25 kg Bulk Jute / PP / Multi-Wall Sack",
  "Custom Container / Private Label",
  "ISPM-15 Export Crate (Luxury / Brass)",
];

const INCOTERM_OPTIONS = ["FOB (India Port / Airport)", "CIF (Destination Port)", "CFR (Destination Port)"];

export default function ExportEnquiryForm({
  divisionMode = "essentials",
  initialSelectedProducts = [],
  onProductsChange,
  onClearSelectedProducts,
}) {
  const [internalSelected, setInternalSelected] = useState(initialSelectedProducts);
  const selectedProducts = onProductsChange ? initialSelectedProducts : internalSelected;
  const setSelectedProducts = (updater) => {
    const next = typeof updater === "function" ? updater(selectedProducts) : updater;
    if (onProductsChange) {
      onProductsChange(next);
    } else {
      setInternalSelected(next);
    }
  };
  const [productToAdd, setProductToAdd] = useState("");
  const [customProductText, setCustomProductText] = useState("");

  const [buyerName, setBuyerName] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [productGrade, setProductGrade] = useState("");
  const [quantity, setQuantity] = useState("");
  const [packaging, setPackaging] = useState(
    divisionMode === "luxury"
      ? "ISPM-15 Export Crate (Luxury / Brass)"
      : "25 kg Bulk Jute / PP / Multi-Wall Sack",
  );
  const [destinationPort, setDestinationPort] = useState("");
  const [incoterm, setIncoterm] = useState("FOB (India Port / Airport)");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);

  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const lockRef = useRef(false);
  const requestIdRef = useRef("");
  const sigRef = useRef("");
  const timeoutRef = useRef(null);
  const formRef = useRef(null);
  const frameName = `aavora-export-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (!onProductsChange && Array.isArray(initialSelectedProducts) && initialSelectedProducts.length > 0) {
      setInternalSelected((prev) => {
        const merged = [...prev];
        for (const item of initialSelectedProducts) {
          if (!merged.includes(item)) merged.push(item);
        }
        return merged;
      });
    }
  }, [initialSelectedProducts, onProductsChange]);

  useEffect(() => {
    function onMsg(event) {
      if (!isAppsScriptResponseOrigin(event.origin)) return;
      const res = event.data;
      if (!res || res.channel !== "aavora-enquiry" || res.requestId !== requestIdRef.current) {
        return;
      }
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
      lockRef.current = false;

      if (res.success === true) {
        requestIdRef.current = "";
        sigRef.current = "";
        setStatus("success");
        setMessage(
          "Thank you. Your export quotation request has reached our sourcing desk. We will confirm grade, current pricing, and freight details shortly.",
        );
        return;
      }

      setStatus("error");
      setMessage(
        typeof res.message === "string"
          ? res.message
          : "We could not confirm submission. Please try again or contact us via WhatsApp.",
      );
    }

    window.addEventListener("message", onMsg);
    return () => {
      window.removeEventListener("message", onMsg);
      window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const catalogChoices =
    divisionMode === "luxury"
      ? [
          ...BRASS_STATUES_CATALOG.map((p) => `${p.name} (${p.priceLabel})`),
          ...LUXURY_FURNITURE_CATEGORIES.map((c) => `${c.name} (Furniture)`),
        ]
      : ESSENTIALS_ALL_PRODUCTS.map((p) => `${p.name} (${p.collection} · ${p.indicativeFob})`);

  function addProductItem(val) {
    const clean = val.trim();
    if (!clean) return;
    setSelectedProducts((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
    setProductToAdd("");
  }

  function removeProductItem(item) {
    setSelectedProducts((prev) => prev.filter((x) => x !== item));
  }

  function buildWaLink() {
    const productsList =
      selectedProducts.length > 0
        ? selectedProducts.join(", ")
        : customProductText.trim() || productToAdd || "Not specified";
    const lines = [
      `Hello Aavora Global (${divisionMode === "essentials" ? "Aavora Essentials" : "Aavora Luxury"}),`,
      `I would like an export quotation for: ${productsList}.`,
      productGrade ? `Grade / Spec: ${productGrade}` : "",
      quantity ? `Required Quantity: ${quantity}` : "",
      packaging ? `Packaging: ${packaging}` : "",
      destinationPort ? `Destination Port: ${destinationPort}` : "",
      incoterm ? `Preferred Incoterm: ${incoterm}` : "",
      country ? `Country: ${country}` : "",
      buyerName ? `Buyer / Company: ${buyerName}` : "",
    ].filter(Boolean);
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (lockRef.current) return;
    setMessage("");

    const resolvedProducts = [
      ...selectedProducts,
      ...(customProductText.trim() ? [customProductText.trim()] : []),
      ...(productToAdd ? [productToAdd] : []),
    ];

    if (
      !buyerName.trim() ||
      !country.trim() ||
      !email.trim() ||
      !whatsapp.trim() ||
      resolvedProducts.length === 0 ||
      !quantity.trim() ||
      !destinationPort.trim()
    ) {
      setStatus("error");
      setMessage(
        "Please select at least one product and complete buyer/company name, country, email, WhatsApp/phone, quantity, and destination port.",
      );
      formRef.current?.reportValidity();
      return;
    }

    if (!consent) {
      setStatus("error");
      setMessage("Please confirm contact consent so our export desk may respond.");
      return;
    }

    if (!isAppsScriptEndpoint) {
      setStatus("error");
      setMessage("Export enquiry endpoint unavailable right now. Please reach us directly via WhatsApp.");
      return;
    }

    lockRef.current = true;
    setStatus("submitting");

    const detailLines = [
      `[Division Export Enquiry: ${divisionMode === "essentials" ? "AAVORA ESSENTIALS" : "AAVORA LUXURY"}]`,
      `Products (${resolvedProducts.length}): ${resolvedProducts.join(" | ")}`,
      `Product Grade / Spec: ${productGrade.trim() || "Standard export grade (confirm options)"}`,
      `Required Quantity: ${quantity.trim()}`,
      `Packaging Preference: ${packaging}`,
      `Destination Port: ${destinationPort.trim()}`,
      `Preferred Incoterm: ${incoterm}`,
      notes.trim() ? `Additional Notes: ${notes.trim()}` : "",
    ].filter(Boolean);

    const payload = {
      fullName: buyerName.trim(),
      companyName: buyerName.trim(),
      email: email.trim(),
      country: country.trim(),
      buyerType: divisionMode === "essentials" ? "Furniture Importer" : "Interior Designer",
      category: "Multiple Categories",
      phone: whatsapp.trim(),
      quantity: quantity.trim().slice(0, 100),
      budget: incoterm,
      details: detailLines.join("\n").slice(0, 5000),
      consent: "on",
      website: "",
    };

    const sig = JSON.stringify(payload);
    if (!requestIdRef.current || sigRef.current !== sig) {
      requestIdRef.current = createRequestId();
      sigRef.current = sig;
    }

    try {
      const transport = document.createElement("form");
      transport.method = "POST";
      transport.action = enquiryEndpoint;
      transport.target = frameName;
      transport.enctype = "application/x-www-form-urlencoded";
      transport.hidden = true;

      for (const [k, v] of Object.entries({ ...payload, requestId: requestIdRef.current })) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = k;
        input.value = v;
        transport.appendChild(input);
      }

      document.body.appendChild(transport);
      timeoutRef.current = window.setTimeout(() => {
        lockRef.current = false;
        setStatus("error");
        setMessage("Unable to confirm receipt within timeout. Please try again or use WhatsApp.");
      }, 30000);
      transport.submit();
      window.setTimeout(() => transport.remove(), 60000);
    } catch {
      lockRef.current = false;
      setStatus("error");
      setMessage("Could not prepare export enquiry. Please try again or use WhatsApp.");
    }
  }

  if (status === "success") {
    return (
      <div className="wizard-confirmation" role="status" aria-live="polite">
        <span className="wizard-step-badge">EXPORT QUOTATION REQUEST RECEIVED</span>
        <h3>Thank You — Export Enquiry Logged.</h3>
        <p>{message}</p>
        <div className="inline-actions">
          <button
            type="button"
            className="button button-forest-outline"
            onClick={() => {
              setStatus("idle");
              setMessage("");
              setSelectedProducts([]);
              onClearSelectedProducts?.();
              setBuyerName("");
              setEmail("");
              setWhatsapp("");
              setProductGrade("");
              setQuantity("");
              setDestinationPort("");
              setNotes("");
              setConsent(false);
            }}
          >
            Submit Another Quotation Request
          </button>
          <a className="button button-forest" href={buildWaLink()} target="_blank" rel="noreferrer">
            <MessageCircle size={15} aria-hidden="true" />
            Continue via WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="export-enquiry-form" onSubmit={handleSubmit} noValidate>
      <iframe name={frameName} title="Export enquiry transport" hidden tabIndex={-1} aria-hidden="true" />

      {/* Multi-Product Selector */}
      <div className="export-multi-product-box">
        <label htmlFor="exp-prod-select">
          Products Required <span aria-hidden="true">*</span> (Select multiple items cleanly)
        </label>
        <div className="export-picker-row">
          <select
            id="exp-prod-select"
            value={productToAdd}
            onChange={(e) => {
              if (e.target.value) addProductItem(e.target.value);
            }}
          >
            <option value="">+ Choose a product from {divisionMode === "essentials" ? "Vegetables & Spices" : "Brass & Furniture"}...</option>
            {catalogChoices.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="export-custom-add">
          <input
            type="text"
            placeholder="Or type another commodity / custom specification and click Add"
            value={customProductText}
            onChange={(e) => setCustomProductText(e.target.value)}
            aria-label="Custom product item"
          />
          <button
            type="button"
            className="card-btn-secondary"
            onClick={() => {
              if (customProductText.trim()) {
                addProductItem(customProductText);
                setCustomProductText("");
              }
            }}
          >
            <Plus size={14} aria-hidden="true" /> Add Item
          </button>
        </div>

        {selectedProducts.length > 0 && (
          <div className="selected-products-chips" aria-label="Selected products for quotation">
            {selectedProducts.map((item) => (
              <span className="selected-prod-chip" key={item}>
                <span>{item}</span>
                <button
                  type="button"
                  aria-label={`Remove ${item}`}
                  onClick={() => removeProductItem(item)}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="form-grid" style={{ marginTop: "18px" }}>
        <div className="form-field">
          <label htmlFor="exp-buyer">Buyer / Company Name <span aria-hidden="true">*</span></label>
          <input
            id="exp-buyer"
            type="text"
            placeholder="Company or importer name"
            value={buyerName}
            onChange={(e) => setBuyerName(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="exp-country">Country <span aria-hidden="true">*</span></label>
          <select id="exp-country" value={country} onChange={(e) => setCountry(e.target.value)} required>
            <option value="">Select importing country</option>
            {COMMON_COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="exp-email">Business Email <span aria-hidden="true">*</span></label>
          <input
            id="exp-email"
            type="email"
            placeholder="procurement@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="exp-wa">WhatsApp / Phone Number <span aria-hidden="true">*</span></label>
          <input
            id="exp-wa"
            type="tel"
            placeholder="+971 / +44 / +65 / +1 ..."
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="exp-grade">Product Grade / Form</label>
          <input
            id="exp-grade"
            type="text"
            placeholder={
              divisionMode === "essentials"
                ? "e.g. Grade A 55mm+, S17 Teja Whole, 99.5% Sortex"
                : "e.g. Antique Gold Patina / 24-inch / Matte Walnut"
            }
            value={productGrade}
            onChange={(e) => setProductGrade(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="exp-qty">Required Quantity <span aria-hidden="true">*</span></label>
          <input
            id="exp-qty"
            type="text"
            placeholder={
              divisionMode === "essentials"
                ? "e.g. 5 MT / 1x 20ft Reefer / 1,000 kg"
                : "e.g. 200 kg brass / 15 pieces"
            }
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="exp-pack">Packaging Preference</label>
          <select id="exp-pack" value={packaging} onChange={(e) => setPackaging(e.target.value)}>
            {PACKAGING_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="exp-port">Destination Port <span aria-hidden="true">*</span></label>
          <input
            id="exp-port"
            type="text"
            placeholder="e.g. Jebel Ali / Jeddah / Rotterdam / Singapore"
            value={destinationPort}
            onChange={(e) => setDestinationPort(e.target.value)}
            required
          />
        </div>

        <div className="form-field field-full">
          <label htmlFor="exp-incoterm">Preferred Incoterm</label>
          <select id="exp-incoterm" value={incoterm} onChange={(e) => setIncoterm(e.target.value)}>
            {INCOTERM_OPTIONS.map((term) => (
              <option key={term} value={term}>{term}</option>
            ))}
          </select>
        </div>

        <div className="form-field field-full">
          <label htmlFor="exp-notes">Additional Export Requirements (Optional)</label>
          <textarea
            id="exp-notes"
            rows={3}
            placeholder="Preferred inspection, private labeling, container mix, or shipment schedule..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      <label className="consent-row" htmlFor="exp-consent">
        <span className="consent-box">
          <input
            id="exp-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            required
          />
          <span className="consent-mark" aria-hidden="true">
            <Check size={11} strokeWidth={2.5} />
          </span>
        </span>
        <span>I agree to receive quotation and shipping follow-up from Aavora Global.</span>
      </label>

      {message && (
        <p className={`form-message${status === "success" ? " is-success" : ""}`} role="alert">
          {message}
        </p>
      )}

      <div className="form-submit-row">
        <button
          type="submit"
          className="button button-forest"
          disabled={status === "submitting"}
        >
          <span>{status === "submitting" ? "Sending Quotation Request..." : "Request Export Quotation"}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>

        <a className="button button-forest-outline" href={buildWaLink()} target="_blank" rel="noreferrer">
          <MessageCircle size={15} aria-hidden="true" />
          <span>WhatsApp Selected Products</span>
        </a>
      </div>
    </form>
  );
}
