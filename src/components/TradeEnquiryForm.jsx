import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, MessageCircle, Upload } from "lucide-react";
import {
  COMMON_COUNTRIES,
  createRequestId,
  enquiryEndpoint,
  isAppsScriptEndpoint,
  isAppsScriptResponseOrigin,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from "./EnquiryForm";

const TRADE_BUYER_TYPES = [
  { label: "Interior designer", appsValue: "Interior Designer" },
  { label: "Architect", appsValue: "Architect" },
  { label: "FF&E consultant", appsValue: "Interior Designer" },
  { label: "Furniture retailer", appsValue: "Furniture Retailer" },
  { label: "Importer / wholesaler", appsValue: "Furniture Importer" },
  { label: "Hospitality procurement", appsValue: "Hotel / Hospitality Business" },
  { label: "Private client", appsValue: "Other" },
  { label: "Other", appsValue: "Other" },
];

const TRADE_INTERESTS = [
  { label: "Bone inlay", appsValue: "Bespoke / Custom Furniture" },
  { label: "Mother of pearl", appsValue: "Bespoke / Custom Furniture" },
  { label: "Statement furniture", appsValue: "Living Room Furniture" },
  { label: "Handicrafts", appsValue: "Contemporary Furniture" },
  { label: "Custom furniture", appsValue: "Bespoke / Custom Furniture" },
  { label: "Project sourcing", appsValue: "Hospitality Furniture" },
];

const QUANTITY_TIERS = [
  "One piece",
  "2–5 pieces",
  "6–20 pieces",
  "More than 20",
  "Project / BOQ",
];

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Could not read file."));
        return;
      }
      const idx = reader.result.indexOf(",");
      if (idx < 0) {
        reject(new Error("Invalid file data."));
        return;
      }
      resolve(reader.result.slice(idx + 1));
    };
    reader.onerror = () => reject(new Error("File read failed."));
    reader.readAsDataURL(file);
  });
}

export default function TradeEnquiryForm({
  defaultBuyerType = "Interior designer",
  defaultInterest = "Bone inlay",
  defaultQuantity = "One piece",
  defaultProductRef = "",
  defaultRequestKind = "",
  submitLabel = "Submit Sourcing Enquiry",
  formContext = "Buyer Enquiry",
}) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [buyerType, setBuyerType] = useState(defaultBuyerType);
  const [interest, setInterest] = useState(defaultInterest);
  const [quantity, setQuantity] = useState(defaultQuantity);
  const [productRef, setProductRef] = useState(defaultProductRef);
  const [requestKind, setRequestKind] = useState(defaultRequestKind);
  const [country, setCountry] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [fileNameLabel, setFileNameLabel] = useState("");

  const submissionLock = useRef(false);
  const formRef = useRef(null);
  const requestIdRef = useRef("");
  const sigRef = useRef("");
  const timeoutRef = useRef(null);
  const frameName = `aavora-trade-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (defaultProductRef) setProductRef(defaultProductRef);
    if (defaultInterest) setInterest(defaultInterest);
    if (defaultQuantity) setQuantity(defaultQuantity);
    if (defaultRequestKind) setRequestKind(defaultRequestKind);
  }, [defaultProductRef, defaultInterest, defaultQuantity, defaultRequestKind]);

  useEffect(() => {
    function handleResponse(event) {
      if (!isAppsScriptResponseOrigin(event.origin)) return;
      const res = event.data;
      if (!res || res.channel !== "aavora-enquiry" || res.requestId !== requestIdRef.current) {
        return;
      }
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
      submissionLock.current = false;

      if (res.success === true) {
        requestIdRef.current = "";
        sigRef.current = "";
        formRef.current?.reset();
        setFileNameLabel("");
        setProductRef("");
        setRequestKind("");
        setDestinationCity("");
        setStatus("success");
        setMessage("Thank you. Your sourcing brief has been recorded by the Aavora Global trade desk.");
        return;
      }
      setStatus("error");
      setMessage(
        typeof res.message === "string"
          ? res.message
          : "We couldn't save your enquiry. Please try again or reach us via WhatsApp.",
      );
    }

    window.addEventListener("message", handleResponse);
    return () => {
      window.removeEventListener("message", handleResponse);
      window.clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = formRef.current;
    if (!form || submissionLock.current) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!isAppsScriptEndpoint) {
      setStatus("error");
      setMessage("Enquiry service endpoint is not configured. Please message us directly on WhatsApp.");
      return;
    }

    const fileInput = form.elements.namedItem("referenceFile");
    const uploadedFile = fileInput instanceof HTMLInputElement ? fileInput.files?.[0] : undefined;
    if (uploadedFile) {
      if (uploadedFile.size > MAX_FILE_BYTES) {
        setStatus("error");
        setMessage("Uploaded files must be 5 MB or smaller.");
        return;
      }
      if (!ALLOWED_TYPES.has(uploadedFile.type)) {
        setStatus("error");
        setMessage("Please upload a JPG, PNG, WebP, AVIF, or PDF moodboard/drawing/BOQ.");
        return;
      }
    }

    submissionLock.current = true;
    setStatus("submitting");
    setMessage("");

    try {
      const fd = new FormData(form);
      const bObj = TRADE_BUYER_TYPES.find((x) => x.label === buyerType) || TRADE_BUYER_TYPES[0];
      const iObj = TRADE_INTERESTS.find((x) => x.label === interest) || TRADE_INTERESTS[0];

      const detailLines = [
        `[${formContext}]`,
        `Buyer Role: ${bObj.label}`,
        `Collection Interest: ${iObj.label}`,
        `Quantity Model: ${quantity}`,
        requestKind ? `Specific Request: ${requestKind}` : "",
        productRef ? `Product Reference / URL: ${productRef}` : "",
        destinationCity ? `Destination City: ${destinationCity}` : "",
        fd.get("deliveryDate") ? `Required Delivery Date: ${fd.get("deliveryDate")}` : "",
        fd.get("additionalNotes") ? `Notes: ${String(fd.get("additionalNotes")).trim()}` : "",
      ].filter(Boolean);

      const payload = {
        fullName: String(fd.get("fullName") || "").trim(),
        companyName: String(fd.get("companyName") || "").trim() || "Private / Studio",
        email: String(fd.get("email") || "").trim(),
        country: destinationCity ? `${country} (${destinationCity})`.slice(0, 100) : country,
        buyerType: bObj.appsValue,
        category: iObj.appsValue,
        phone: String(fd.get("phone") || "").trim(),
        quantity,
        budget: String(fd.get("budget") || "").trim(),
        details: detailLines.join("\n").slice(0, 5000),
        consent: fd.get("consent") ? "on" : "",
        website: String(fd.get("website") || ""),
      };

      const sig = JSON.stringify([payload, uploadedFile ? `${uploadedFile.name}:${uploadedFile.size}` : ""]);
      if (!requestIdRef.current || sigRef.current !== sig) {
        requestIdRef.current = createRequestId();
        sigRef.current = sig;
      }

      const fileBase64 = uploadedFile ? await readFileAsBase64(uploadedFile) : "";
      const transport = document.createElement("form");
      transport.method = "POST";
      transport.action = enquiryEndpoint;
      transport.target = frameName;
      transport.enctype = "application/x-www-form-urlencoded";
      transport.hidden = true;

      for (const [k, v] of Object.entries({
        ...payload,
        requestId: requestIdRef.current,
        fileName: uploadedFile?.name || "",
        fileMimeType: uploadedFile?.type || "",
        fileBase64,
      })) {
        const inp = document.createElement("input");
        inp.type = "hidden";
        inp.name = k;
        inp.value = v;
        transport.appendChild(inp);
      }

      document.body.appendChild(transport);
      timeoutRef.current = window.setTimeout(() => {
        submissionLock.current = false;
        setStatus("error");
        setMessage("Unable to confirm receipt. Please check your connection or contact us directly on WhatsApp.");
      }, 30000);
      transport.submit();
      window.setTimeout(() => transport.remove(), 60000);
    } catch {
      submissionLock.current = false;
      setStatus("error");
      setMessage("We couldn't submit your request right now. Please try again or reach us via WhatsApp.");
    }
  }

  const waSummary = [
    `Hello Aavora Global (${formContext}),`,
    `Interest: ${interest}`,
    `Quantity: ${quantity}`,
    buyerType ? `Role: ${buyerType}` : "",
    requestKind ? `Request: ${requestKind}` : "",
    productRef ? `Product: ${productRef}` : "",
    country ? `Destination: ${country}${destinationCity ? ` — ${destinationCity}` : ""}` : "",
  ].filter(Boolean);

  const waHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(waSummary.join(" | "))}`;

  return (
    <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <iframe name={frameName} title="Enquiry response frame" hidden tabIndex={-1} aria-hidden="true" />
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="trade-website">Website</label>
        <input id="trade-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="trade-name">Name <span aria-hidden="true">*</span></label>
          <input id="trade-name" name="fullName" type="text" placeholder="Your full name" required />
        </div>

        <div className="form-field">
          <label htmlFor="trade-company">Company or studio <span aria-hidden="true">*</span></label>
          <input id="trade-company" name="companyName" type="text" placeholder="Design studio, boutique, or firm" required />
        </div>

        <div className="form-field">
          <label htmlFor="trade-country">Country <span aria-hidden="true">*</span></label>
          <select id="trade-country" name="country" value={country} onChange={(e) => setCountry(e.target.value)} required>
            <option value="">Select country</option>
            {COMMON_COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="trade-city">Destination city</label>
          <input
            id="trade-city"
            name="destinationCity"
            type="text"
            placeholder="e.g. Dubai, Riyadh, London, Mumbai"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="trade-email">Email <span aria-hidden="true">*</span></label>
          <input id="trade-email" name="email" type="email" placeholder="studio@company.com" required />
        </div>

        <div className="form-field">
          <label htmlFor="trade-whatsapp">WhatsApp</label>
          <input id="trade-whatsapp" name="phone" type="tel" placeholder="+971 / +966 / +44" />
        </div>

        <div className="form-field">
          <label htmlFor="trade-buyer">Buyer type <span aria-hidden="true">*</span></label>
          <select id="trade-buyer" name="buyerType" value={buyerType} onChange={(e) => setBuyerType(e.target.value)} required>
            {TRADE_BUYER_TYPES.map((b) => (
              <option key={b.label} value={b.label}>{b.label}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="trade-interest">Product interest <span aria-hidden="true">*</span></label>
          <select id="trade-interest" name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} required>
            {TRADE_INTERESTS.map((i) => (
              <option key={i.label} value={i.label}>{i.label}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="trade-qty">Quantity <span aria-hidden="true">*</span></label>
          <select id="trade-qty" name="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} required>
            {QUANTITY_TIERS.map((q) => (
              <option key={q} value={q}>{q}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="trade-delivery">Required delivery date</label>
          <input id="trade-delivery" name="deliveryDate" type="text" placeholder="e.g. Q2 2027 / target month" />
        </div>

        <div className="form-field">
          <label htmlFor="trade-budget">Target budget (optional)</label>
          <input id="trade-budget" name="budget" type="text" placeholder="Optional indicative range" />
        </div>

        <div className="form-field">
          <label htmlFor="trade-ref">Product reference / URL</label>
          <input
            id="trade-ref"
            name="productRef"
            type="text"
            placeholder="Product title or reference URL"
            value={productRef}
            onChange={(e) => setProductRef(e.target.value)}
          />
        </div>

        <div className="form-field field-full">
          <label htmlFor="trade-file">Upload image, moodboard, drawing, or BOQ (Max 5 MB)</label>
          <label className="upload-dropzone" htmlFor="trade-file">
            <Upload size={16} aria-hidden="true" />
            <span>{fileNameLabel || "Attach JPG, PNG, WebP, AVIF, or PDF (moodboard, CAD sketch, BOQ)"}</span>
            <input
              id="trade-file"
              name="referenceFile"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.avif,.pdf"
              className="sr-only"
              onChange={(e) => setFileNameLabel(e.target.files?.[0]?.name || "")}
            />
          </label>
        </div>

        <div className="form-field field-full">
          <label htmlFor="trade-notes">Additional notes</label>
          <textarea
            id="trade-notes"
            name="additionalNotes"
            rows={4}
            placeholder="Describe preferred materials, dimensions, custom finish requests, or room-by-room schedule."
          />
        </div>
      </div>

      <label className="consent-row" htmlFor="trade-consent">
        <span className="consent-box">
          <input id="trade-consent" name="consent" type="checkbox" required />
          <span className="consent-mark" aria-hidden="true">
            <Check size={11} strokeWidth={2.4} />
          </span>
        </span>
        <span>I agree to be contacted by Aavora Global regarding this sourcing requirement.</span>
      </label>

      <div className="form-submit-row">
        <button className="button button-dark form-submit" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting..." : submitLabel}
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>

        <a className="button button-forest-outline" href={waHref} target="_blank" rel="noreferrer">
          <MessageCircle size={15} aria-hidden="true" />
          WhatsApp {WHATSAPP_NUMBER_DISPLAY}
        </a>
      </div>

      <p className={`form-message${status === "success" ? " is-success" : ""}`} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
