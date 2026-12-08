import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import {
  createRequestId,
  enquiryEndpoint,
  isAppsScriptEndpoint,
  isAppsScriptResponseOrigin,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from "./EnquiryForm";

const SAUDI_BUYER_TYPES = [
  { label: "Importer", appsScriptValue: "Furniture Importer" },
  { label: "Furniture wholesaler", appsScriptValue: "Furniture Wholesaler" },
  { label: "Retailer", appsScriptValue: "Furniture Retailer" },
  { label: "Hotel / hospitality procurement", appsScriptValue: "Hotel / Hospitality Business" },
  { label: "Interior designer", appsScriptValue: "Interior Designer" },
  { label: "Project contractor", appsScriptValue: "Other" },
  { label: "Other", appsScriptValue: "Other" },
];

const SAUDI_TABLE_CATEGORIES = [
  { label: "Dining tables", appsScriptValue: "Dining Furniture" },
  { label: "Coffee tables", appsScriptValue: "Living Room Furniture" },
  { label: "Console tables", appsScriptValue: "Living Room Furniture" },
  { label: "Side tables", appsScriptValue: "Living Room Furniture" },
  { label: "Nesting tables", appsScriptValue: "Contemporary Furniture" },
  { label: "Office tables", appsScriptValue: "Contemporary Furniture" },
  { label: "Mixed table collection", appsScriptValue: "Multiple Categories" },
];

const REQUIREMENT_SCOPES = [
  "Sample order",
  "Small wholesale order",
  "20-foot container",
  "40-foot container",
  "Project requirement",
  "Not decided",
];

function mapProductCategoryToOption(cat) {
  if (!cat) return "Mixed table collection";
  const low = cat.toLowerCase();
  if (low.includes("dining")) return "Dining tables";
  if (low.includes("coffee")) return "Coffee tables";
  if (low.includes("console")) return "Console tables";
  if (low.includes("side")) return "Side tables";
  if (low.includes("nesting")) return "Nesting tables";
  if (low.includes("study") || low.includes("office")) return "Office tables";
  return "Mixed table collection";
}

export default function SaudiEnquiryForm({ preselectedProduct = null }) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [buyerType, setBuyerType] = useState("Importer");
  const [tableCategory, setTableCategory] = useState("Mixed table collection");
  const [requirementScope, setRequirementScope] = useState("Project requirement");
  const [destinationCity, setDestinationCity] = useState("");
  const [quantity, setQuantity] = useState("");
  const [materialNotes, setMaterialNotes] = useState("");
  const [selectedTableName, setSelectedTableName] = useState("");

  const submissionLock = useRef(false);
  const formRef = useRef(null);
  const requestIdRef = useRef("");
  const requestSignatureRef = useRef("");
  const timeoutRef = useRef(null);
  const frameName = `aavora-saudi-resp-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (preselectedProduct) {
      setSelectedTableName(preselectedProduct.name);
      setTableCategory(mapProductCategoryToOption(preselectedProduct.category));
    }
  }, [preselectedProduct]);

  useEffect(() => {
    function handleResponse(event) {
      if (!isAppsScriptResponseOrigin(event.origin)) return;
      const response = event.data;
      if (
        !response ||
        response.channel !== "aavora-enquiry" ||
        response.requestId !== requestIdRef.current
      ) {
        return;
      }

      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
      submissionLock.current = false;

      if (response.success === true) {
        requestIdRef.current = "";
        requestSignatureRef.current = "";
        formRef.current?.reset();
        setSelectedTableName("");
        setDestinationCity("");
        setQuantity("");
        setMaterialNotes("");
        setStatus("success");
        setMessage(
          "Thank you. Your Saudi Tables quotation request has been saved and routed to the Aavora Global trade desk.",
        );
        return;
      }

      setStatus("error");
      setMessage(
        typeof response.message === "string"
          ? response.message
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
      setMessage(
        "The enquiry service endpoint is not configured in this environment. Please contact us via WhatsApp.",
      );
      return;
    }

    submissionLock.current = true;
    setStatus("submitting");
    setMessage("");

    try {
      const fd = new FormData(form);
      const fullName = String(fd.get("fullName") || "").trim();
      const companyName = String(fd.get("companyName") || "").trim() || "Not specified";
      const email = String(fd.get("email") || "").trim();
      const phone = String(fd.get("phone") || "").trim();
      const city = String(fd.get("destinationCity") || "").trim();
      const qty = String(fd.get("quantity") || "").trim();
      const budget = String(fd.get("budget") || "").trim();
      const mats = String(fd.get("materialNotes") || "").trim();
      const notes = String(fd.get("additionalNotes") || "").trim();

      const buyerObj = SAUDI_BUYER_TYPES.find((b) => b.label === buyerType) || SAUDI_BUYER_TYPES[0];
      const catObj =
        SAUDI_TABLE_CATEGORIES.find((c) => c.label === tableCategory) ||
        SAUDI_TABLE_CATEGORIES[SAUDI_TABLE_CATEGORIES.length - 1];

      const detailLines = [
        "[Saudi Arabia Table Collection Enquiry]",
        `Saudi Buyer Type: ${buyerObj.label}`,
        `Interested Category: ${catObj.label}`,
        selectedTableName ? `Selected Table Reference: ${selectedTableName}` : "",
        `Estimated Requirement: ${requirementScope}`,
        `Destination City / Port (KSA): ${city}`,
        mats ? `Material & Finish Requirements: ${mats}` : "",
        notes ? `Additional Requirements: ${notes}` : "",
      ].filter(Boolean);

      const countryField = city ? `Saudi Arabia — ${city}`.slice(0, 100) : "Saudi Arabia";

      const payloadMap = {
        fullName,
        companyName,
        email,
        country: countryField,
        buyerType: buyerObj.appsScriptValue,
        category: catObj.appsScriptValue,
        phone,
        quantity: qty || requirementScope,
        budget,
        details: detailLines.join("\n").slice(0, 5000),
        consent: fd.get("consent") ? "on" : "",
        website: String(fd.get("website") || ""),
      };

      const sig = JSON.stringify(payloadMap);
      if (!requestIdRef.current || requestSignatureRef.current !== sig) {
        requestIdRef.current = createRequestId();
        requestSignatureRef.current = sig;
      }

      const transportForm = document.createElement("form");
      transportForm.method = "POST";
      transportForm.action = enquiryEndpoint;
      transportForm.target = frameName;
      transportForm.enctype = "application/x-www-form-urlencoded";
      transportForm.hidden = true;

      const allFields = {
        ...payloadMap,
        requestId: requestIdRef.current,
        fileName: "",
        fileMimeType: "",
        fileBase64: "",
      };

      for (const [k, v] of Object.entries(allFields)) {
        const inp = document.createElement("input");
        inp.type = "hidden";
        inp.name = k;
        inp.value = v;
        transportForm.appendChild(inp);
      }

      document.body.appendChild(transportForm);
      timeoutRef.current = window.setTimeout(() => {
        submissionLock.current = false;
        setStatus("error");
        setMessage(
          "We couldn't confirm receipt of your enquiry. Please check your connection or message us directly on WhatsApp.",
        );
      }, 30000);
      transportForm.submit();
      window.setTimeout(() => transportForm.remove(), 60000);
    } catch {
      submissionLock.current = false;
      setStatus("error");
      setMessage("We couldn't prepare your enquiry right now. Please try again or reach us on WhatsApp.");
    }
  }

  const waMessageParts = [
    "Hello Aavora Global, I am enquiring regarding the Saudi Arabia Table Collection.",
    `Category: ${tableCategory}`,
    selectedTableName ? `Table Design: ${selectedTableName}` : "",
    `Requirement: ${requirementScope}`,
    destinationCity ? `Destination (KSA): ${destinationCity}` : "",
    quantity ? `Quantity: ${quantity}` : "",
    materialNotes ? `Material/Finish Notes: ${materialNotes}` : "",
  ].filter(Boolean);

  const whatsappHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(waMessageParts.join(" | "))}`;

  return (
    <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <iframe
        name={frameName}
        title="Saudi enquiry submission response"
        hidden
        tabIndex={-1}
        aria-hidden="true"
      />
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="saudi-website">Website</label>
        <input id="saudi-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="saudi-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="saudi-name"
            name="fullName"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="saudi-company">
            Company <span aria-hidden="true">*</span>
          </label>
          <input
            id="saudi-company"
            name="companyName"
            type="text"
            placeholder="Trading company, hotel group, or studio"
            autoComplete="organization"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="saudi-email">
            Business email <span aria-hidden="true">*</span>
          </label>
          <input
            id="saudi-email"
            name="email"
            type="email"
            placeholder="name@company.com.sa"
            autoComplete="email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="saudi-phone">WhatsApp / phone</label>
          <input
            id="saudi-phone"
            name="phone"
            type="tel"
            placeholder="+966 5X XXX XXXX"
            autoComplete="tel"
          />
        </div>

        <div className="form-field">
          <label htmlFor="saudi-buyer-type">
            Buyer type <span aria-hidden="true">*</span>
          </label>
          <select
            id="saudi-buyer-type"
            name="saudiBuyerType"
            value={buyerType}
            onChange={(e) => setBuyerType(e.target.value)}
            required
          >
            {SAUDI_BUYER_TYPES.map((opt) => (
              <option key={opt.label} value={opt.label}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="saudi-category">
            Interested table categories <span aria-hidden="true">*</span>
          </label>
          <select
            id="saudi-category"
            name="saudiCategory"
            value={tableCategory}
            onChange={(e) => setTableCategory(e.target.value)}
            required
          >
            {SAUDI_TABLE_CATEGORIES.map((opt) => (
              <option key={opt.label} value={opt.label}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="saudi-requirement">Estimated requirement</label>
          <select
            id="saudi-requirement"
            name="requirementScope"
            value={requirementScope}
            onChange={(e) => setRequirementScope(e.target.value)}
          >
            {REQUIREMENT_SCOPES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="saudi-destination">
            Destination city / port in Saudi Arabia <span aria-hidden="true">*</span>
          </label>
          <input
            id="saudi-destination"
            name="destinationCity"
            type="text"
            placeholder="e.g. Riyadh, Jeddah Port, Dammam"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="saudi-quantity">Expected quantity</label>
          <input
            id="saudi-quantity"
            name="quantity"
            type="text"
            placeholder="e.g. 25 dining tables / 1x 20ft mix"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="saudi-budget">Target budget (optional)</label>
          <input
            id="saudi-budget"
            name="budget"
            type="text"
            placeholder="Optional indicative USD / SAR range"
          />
        </div>

        <div className="form-field field-full">
          <label htmlFor="saudi-materials">Material and finish requirements</label>
          <input
            id="saudi-materials"
            name="materialNotes"
            type="text"
            placeholder="e.g. Solid mango wood walnut polish, matte charcoal oak, bone inlay black/ivory"
            value={materialNotes}
            onChange={(e) => setMaterialNotes(e.target.value)}
          />
        </div>

        {selectedTableName && (
          <div className="form-field field-full">
            <label htmlFor="saudi-selected-table">Selected collection model</label>
            <input
              id="saudi-selected-table"
              name="selectedTableName"
              type="text"
              value={selectedTableName}
              onChange={(e) => setSelectedTableName(e.target.value)}
            />
          </div>
        )}

        <div className="form-field field-full">
          <label htmlFor="saudi-notes">Additional requirements</label>
          <textarea
            id="saudi-notes"
            name="additionalNotes"
            rows={4}
            placeholder="Share table dimensions, seating capacity needed, custom colour specs, or hospitality schedule."
          />
        </div>
      </div>

      <label className="consent-row" htmlFor="saudi-consent">
        <span className="consent-box">
          <input id="saudi-consent" name="consent" type="checkbox" required />
          <span className="consent-mark" aria-hidden="true">
            <Check size={11} strokeWidth={2.4} />
          </span>
        </span>
        <span>
          I agree to be contacted by Aavora Global regarding this Saudi Tables quotation request.
        </span>
      </label>

      <div className="form-submit-row">
        <button
          className="button button-dark form-submit"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Submitting..." : "Request a Saudi Tables Quotation"}
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>

        <a
          className="button button-forest-outline"
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={15} aria-hidden="true" />
          WhatsApp {WHATSAPP_NUMBER_DISPLAY}
        </a>
      </div>

      <p
        className={`form-message${status === "success" ? " is-success" : ""}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
