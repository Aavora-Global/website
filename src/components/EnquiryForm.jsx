import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";

export const BUYER_TYPES = [
  "Furniture Importer",
  "Furniture Wholesaler",
  "Furniture Retailer",
  "Interior Designer",
  "Architect",
  "Hotel / Hospitality Business",
  "Furniture Distributor",
  "Other",
];

export const APPS_SCRIPT_CATEGORIES = [
  "Bedroom Furniture",
  "Dining Furniture",
  "Living Room Furniture",
  "Contemporary Furniture",
  "Hospitality Furniture",
  "Bespoke / Custom Furniture",
  "Multiple Categories",
];

export const COMMON_COUNTRIES = [
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Oman",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Australia",
  "Canada",
  "Singapore",
  "India",
  "Other",
];

export const WHATSAPP_NUMBER_DISPLAY = "+91 7300792827";
export const WHATSAPP_NUMBER_TELEPHONE = "+91-7300792827";
export const WHATSAPP_BASE_URL = "https://wa.me/917300792827";

export const enquiryEndpoint = import.meta.env.VITE_ENQUIRY_API_URL?.trim();
const maxReferenceFileBytes = 5 * 1024 * 1024;
const allowedReferenceFileTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

export const isAppsScriptEndpoint = (() => {
  if (!enquiryEndpoint) return false;
  try {
    const url = new URL(enquiryEndpoint);
    return (
      url.protocol === "https:" &&
      url.hostname === "script.google.com" &&
      /^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)
    );
  } catch {
    return false;
  }
})();

export function isAppsScriptResponseOrigin(origin) {
  try {
    const url = new URL(origin);
    return (
      url.protocol === "https:" &&
      (url.hostname === "script.google.com" ||
        url.hostname === "script.googleusercontent.com" ||
        url.hostname.endsWith("-script.googleusercontent.com"))
    );
  } catch {
    return false;
  }
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("The selected file could not be read."));
        return;
      }
      const separator = reader.result.indexOf(",");
      if (separator < 0) {
        reject(new Error("The selected file could not be prepared."));
        return;
      }
      resolve(reader.result.slice(separator + 1));
    };
    reader.onerror = () => reject(new Error("The selected file could not be read."));
    reader.readAsDataURL(file);
  });
}

export function createRequestId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error("Secure request IDs are unavailable in this browser.");
  }
  return Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function Field({ label, name, required, className = "", children, ...props }) {
  return (
    <div className={`form-field ${className}`}>
      <label htmlFor={name}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children || <input id={name} name={name} required={required} {...props} />}
    </div>
  );
}

export default function EnquiryForm({
  prefillProduct = "",
  prefillProductUrl = "",
  defaultCategory = "",
  compact = false,
  onSuccess,
}) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [productInterest, setProductInterest] = useState(
    prefillProduct
      ? prefillProductUrl
        ? `${prefillProduct} (${prefillProductUrl})`
        : prefillProduct
      : "",
  );
  const [projectType, setProjectType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    APPS_SCRIPT_CATEGORIES.includes(defaultCategory) ? defaultCategory : "Multiple Categories",
  );
  const [buyerType, setBuyerType] = useState("Other");

  const submissionLock = useRef(false);
  const formRef = useRef(null);
  const requestIdRef = useRef("");
  const requestSignatureRef = useRef("");
  const timeoutRef = useRef(null);
  const frameName = `aavora-response-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (prefillProduct) {
      setProductInterest(
        prefillProductUrl ? `${prefillProduct} (${prefillProductUrl})` : prefillProduct,
      );
    }
    if (defaultCategory && APPS_SCRIPT_CATEGORIES.includes(defaultCategory)) {
      setSelectedCategory(defaultCategory);
    }
  }, [prefillProduct, prefillProductUrl, defaultCategory]);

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
        setStatus("success");
        setMessage("Thank you. Your enquiry has been received by the Aavora Global trade desk.");
        onSuccess?.();
        return;
      }

      setStatus("error");
      setMessage(
        typeof response.message === "string"
          ? response.message
          : "We couldn't save your enquiry. Please try again later.",
      );
    }

    window.addEventListener("message", handleResponse);
    return () => {
      window.removeEventListener("message", handleResponse);
      window.clearTimeout(timeoutRef.current);
    };
  }, [onSuccess]);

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
      setMessage("The enquiry service endpoint is not configured in this environment.");
      return;
    }

    const fileInput = form.elements.namedItem("referenceImage");
    const referenceFile =
      fileInput instanceof HTMLInputElement ? fileInput.files?.[0] : undefined;
    if (referenceFile) {
      if (referenceFile.size > maxReferenceFileBytes) {
        setStatus("error");
        setMessage("Reference files must be 5 MB or smaller.");
        return;
      }
      if (!allowedReferenceFileTypes.has(referenceFile.type)) {
        setStatus("error");
        setMessage("Upload a JPG, PNG, WebP, AVIF or PDF reference file.");
        return;
      }
    }

    submissionLock.current = true;
    setStatus("submitting");
    setMessage("");

    try {
      const formData = new FormData(form);
      // Compose clean details preserving product of interest & project type for Apps Script schema
      const rawNotes = String(formData.get("additionalNotes") || "").trim();
      const parts = [];
      if (productInterest.trim()) parts.push(`Product of interest: ${productInterest.trim()}`);
      if (projectType.trim()) parts.push(`Project type: ${projectType.trim()}`);
      if (rawNotes) parts.push(`Notes: ${rawNotes}`);
      const composedDetails =
        parts.join("\n") || "General sourcing enquiry via aavoraglobal.in";

      const resolvedCompany = String(formData.get("companyName") || "").trim() || "Not specified";
      const resolvedCountry = String(formData.get("country") || "").trim() || "International";

      const payloadMap = {
        fullName: String(formData.get("fullName") || "").trim(),
        companyName: resolvedCompany,
        email: String(formData.get("email") || "").trim(),
        country: resolvedCountry,
        buyerType: BUYER_TYPES.includes(buyerType) ? buyerType : "Other",
        category: APPS_SCRIPT_CATEGORIES.includes(selectedCategory)
          ? selectedCategory
          : "Multiple Categories",
        phone: String(formData.get("phone") || "").trim(),
        quantity: String(formData.get("quantity") || "").trim(),
        budget: String(formData.get("budget") || "").trim(),
        details: composedDetails.slice(0, 5000),
        consent: formData.get("consent") ? "on" : "",
        website: String(formData.get("website") || ""),
      };

      const signature = JSON.stringify([
        payloadMap,
        referenceFile ? `${referenceFile.name}:${referenceFile.size}:${referenceFile.lastModified}` : "",
      ]);
      if (!requestIdRef.current || requestSignatureRef.current !== signature) {
        requestIdRef.current = createRequestId();
        requestSignatureRef.current = signature;
      }

      const fileBase64 = referenceFile ? await readFileAsBase64(referenceFile) : "";
      const transportForm = document.createElement("form");
      transportForm.method = "POST";
      transportForm.action = enquiryEndpoint;
      transportForm.target = frameName;
      transportForm.enctype = "application/x-www-form-urlencoded";
      transportForm.hidden = true;

      const allFields = {
        ...payloadMap,
        requestId: requestIdRef.current,
        fileName: referenceFile?.name || "",
        fileMimeType: referenceFile?.type || "",
        fileBase64,
      };
      for (const [key, value] of Object.entries(allFields)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        transportForm.appendChild(input);
      }

      document.body.appendChild(transportForm);
      timeoutRef.current = window.setTimeout(() => {
        submissionLock.current = false;
        setStatus("error");
        setMessage(
          "We couldn't confirm whether your enquiry reached our sheet. Please check your connection or reach us directly on WhatsApp.",
        );
      }, 30000);
      transportForm.submit();
      window.setTimeout(() => transportForm.remove(), 60000);
    } catch {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
      setStatus("error");
      submissionLock.current = false;
      setMessage("We couldn't prepare your enquiry. Please try again.");
    }
  }

  const whatsappText = encodeURIComponent(
    productInterest
      ? `Hello Aavora Global, I would like to enquire about: ${productInterest}`
      : "Hello Aavora Global, I would like to discuss furniture sourcing requirements.",
  );

  return (
    <>
      <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <Field label="Name" name="fullName" required autoComplete="name" placeholder="Your full name" />
          <Field label="Company" name="companyName" autoComplete="organization" placeholder="Company or studio (optional)" />
          <Field
            label="Business email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
          />
          <Field label="Country" name="country">
            <input
              id="country"
              name="country"
              list="aavora-countries"
              autoComplete="country-name"
              placeholder="e.g. UAE, UK, USA"
            />
            <datalist id="aavora-countries">
              {COMMON_COUNTRIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>

          <Field label="Product of interest" name="productInterest" className="field-full">
            <input
              id="productInterest"
              name="productInterest"
              value={productInterest}
              onChange={(e) => setProductInterest(e.target.value)}
              placeholder="Product name, category, or catalogue URL"
            />
          </Field>

          <Field label="Quantity requirement" name="quantity" placeholder="e.g. 25 units / project brief" />
          <Field label="Project type" name="projectType">
            <select
              id="projectType"
              name="projectType"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
            >
              <option value="">Select project type (optional)</option>
              <option value="Residential Villa / Home">Residential Villa / Home</option>
              <option value="Hotel / Resort / Hospitality">Hotel / Resort / Hospitality</option>
              <option value="Restaurant / Café / Lounge">Restaurant / Café / Lounge</option>
              <option value="Retail / Wholesale Assortment">Retail / Wholesale Assortment</option>
              <option value="Commercial / Office Interior">Commercial / Office Interior</option>
              <option value="Custom / Bespoke Brief">Custom / Bespoke Brief</option>
            </select>
          </Field>

          {!compact && (
            <>
              <Field label="Buyer profile" name="buyerType">
                <select
                  id="buyerType"
                  name="buyerType"
                  value={buyerType}
                  onChange={(e) => setBuyerType(e.target.value)}
                >
                  {BUYER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Primary furniture category" name="category">
                <select
                  id="category"
                  name="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {APPS_SCRIPT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="WhatsApp / phone number" name="phone" type="tel" autoComplete="tel" placeholder="+971 / +44 / +1..." />
              <Field label="Reference image or drawing" name="referenceImage">
                <input
                  id="referenceImage"
                  name="referenceImage"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.avif,.pdf"
                  className="file-input"
                />
                <span className="upload-note">Optional JPG, PNG, WebP, AVIF or PDF (up to 5 MB).</span>
              </Field>
            </>
          )}

          <Field label="Additional requirements" name="additionalNotes" className="field-full">
            <textarea
              id="additionalNotes"
              name="additionalNotes"
              rows={compact ? 3 : 4}
              placeholder="Share preferred materials, dimensions, finishes, destination market, or timeline."
            />
          </Field>
        </div>

        <div className="honeypot-field" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" />
        </div>

        <label className="consent-row" htmlFor={`consent-${frameName}`}>
          <input id={`consent-${frameName}`} name="consent" type="checkbox" required />
          <span>I agree to be contacted by Aavora Global regarding this sourcing enquiry.</span>
        </label>

        <div className="form-submit-row">
          <button className="button button-dark" type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Submitting…" : "Submit Enquiry"}
            {status === "success" ? <Check size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
          </button>
          <a
            className="button button-forest-outline"
            href={`${WHATSAPP_BASE_URL}?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} aria-hidden="true" />
            WhatsApp Enquiry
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
      <iframe
        className="submission-frame"
        name={frameName}
        title="Enquiry submission response"
        aria-hidden="true"
        tabIndex="-1"
      />
    </>
  );
}
