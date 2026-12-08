import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Layers3,
  MessageCircle,
  Package,
  PencilRuler,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  COMMON_COUNTRIES,
  createRequestId,
  enquiryEndpoint,
  isAppsScriptEndpoint,
  isAppsScriptResponseOrigin,
  WHATSAPP_BASE_URL,
} from "./EnquiryForm";

const STEP_ONE_OPTIONS = [
  {
    id: "statement",
    label: "A statement piece",
    hint: "Single bone-inlay console, mirror, cabinet, or table",
    icon: Sparkles,
  },
  {
    id: "project",
    label: "Furniture for a project",
    hint: "Residential villa, apartment, or multi-room brief",
    icon: Layers3,
  },
  {
    id: "custom",
    label: "Custom-made furniture",
    hint: "Tailored dimensions, finish, or drawing-led sourcing",
    icon: PencilRuler,
  },
  {
    id: "collection",
    label: "A curated collection",
    hint: "Small-batch assortment for studios or boutiques",
    icon: Package,
  },
  {
    id: "hospitality",
    label: "Hospitality / commercial sourcing",
    hint: "Hotel guestrooms, lobbies, restaurants, lounges",
    icon: Building2,
  },
  {
    id: "other",
    label: "Something else",
    hint: "General trade introduction or sourcing query",
    icon: MessageCircle,
  },
];

const PROJECT_CATEGORY_OPTIONS = [
  "Dining Tables",
  "Coffee & Lounge Tables",
  "Console Tables",
  "Bone Inlay",
  "Mother of Pearl",
  "Bedside & Bedroom",
  "Study / Office",
  "Mirrors & Accents",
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
      const sep = reader.result.indexOf(",");
      if (sep < 0) {
        reject(new Error("Invalid file data."));
        return;
      }
      resolve(reader.result.slice(sep + 1));
    };
    reader.onerror = () => reject(new Error("File read failed."));
    reader.readAsDataURL(file);
  });
}

function mapAppsScriptBuyerType(selections, intendedUse) {
  if (selections.includes("hospitality")) return "Hotel / Hospitality Business";
  if (intendedUse === "Interior design studio") return "Interior Designer";
  if (intendedUse === "Retail showroom") return "Furniture Retailer";
  if (intendedUse === "Wholesale / distribution") return "Furniture Wholesaler";
  if (selections.includes("project")) return "Interior Designer";
  return "Other";
}

function mapAppsScriptCategory(categories, statementCat) {
  const joined = `${categories.join(" ")} ${statementCat}`.toLowerCase();
  if (joined.includes("dining")) return "Dining Furniture";
  if (joined.includes("bedroom") || joined.includes("bedside")) return "Bedroom Furniture";
  if (joined.includes("coffee") || joined.includes("console") || joined.includes("lounge")) {
    return "Living Room Furniture";
  }
  if (joined.includes("bone") || joined.includes("mother") || joined.includes("custom")) {
    return "Bespoke / Custom Furniture";
  }
  return "Multiple Categories";
}

export default function ConsultationWizard() {
  const [step, setStep] = useState(1);
  const [selectedPaths, setSelectedPaths] = useState(["statement"]);
  const [stepError, setStepError] = useState("");

  // Step 2 contextual answers
  const [statementCat, setStatementCat] = useState("");
  const [statementQty, setStatementQty] = useState("1 piece");
  const [projectType, setProjectType] = useState("");
  const [projectCategories, setProjectCategories] = useState([]);
  const [projectScale, setProjectScale] = useState("");
  const [customDims, setCustomDims] = useState("");
  const [customFinish, setCustomFinish] = useState("");
  const [intendedUse, setIntendedUse] = useState("");
  const [collectionQty, setCollectionQty] = useState("");
  const [otherNotes, setOtherNotes] = useState("");
  const [attachedFile, setAttachedFile] = useState(null);

  // Step 3 contact details
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [company, setCompany] = useState("");
  const [finalMessage, setFinalMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitStatus, setSubmitStatus] = useState("idle");
  const [submitMsg, setSubmitMsg] = useState("");

  const lockRef = useRef(false);
  const requestIdRef = useRef("");
  const sigRef = useRef("");
  const timeoutRef = useRef(null);
  const formRef = useRef(null);
  const frameName = `aavora-wizard-${useId().replace(/:/g, "")}`;

  const hasStatement = selectedPaths.includes("statement");
  const hasProject = selectedPaths.includes("project") || selectedPaths.includes("hospitality");
  const hasCustom = selectedPaths.includes("custom");
  const hasCollection = selectedPaths.includes("collection");
  const hasOther = selectedPaths.includes("other");

  useEffect(() => {
    function handleResponse(event) {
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
        setSubmitStatus("success");
        setSubmitMsg(
          "Thank you. Your enquiry has reached our sourcing desk. We'll review your requirements and get back to you.",
        );
        return;
      }

      setSubmitStatus("error");
      setSubmitMsg(
        typeof res.message === "string"
          ? res.message
          : "We couldn't save your enquiry right now. Please try again or reach us via WhatsApp.",
      );
    }

    window.addEventListener("message", handleResponse);
    return () => {
      window.removeEventListener("message", handleResponse);
      window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function togglePath(id) {
    setStepError("");
    setSelectedPaths((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function toggleProjectCategory(cat) {
    setProjectCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  }

  function handleFileChange(event) {
    setStepError("");
    const file = event.target.files?.[0];
    if (!file) {
      setAttachedFile(null);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setStepError("Reference files must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      setStepError("Please upload a JPG, PNG, WebP, AVIF, or PDF file.");
      event.target.value = "";
      return;
    }
    setAttachedFile(file);
  }

  function goNext() {
    setStepError("");
    if (step === 1 && selectedPaths.length === 0) {
      setStepError("Please select at least one option to continue.");
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  }

  function goBack() {
    setStepError("");
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (lockRef.current) return;
    setStepError("");
    setSubmitMsg("");

    const form = formRef.current;
    if (!fullName.trim() || !email.trim() || !country.trim()) {
      setStepError("Please enter your name, email address, and country.");
      form?.reportValidity();
      return;
    }
    if (form && !form.checkValidity()) {
      setStepError("Please check the highlighted contact details and try again.");
      form.reportValidity();
      return;
    }
    if (!consent) {
      setStepError("Please confirm consent so our sourcing desk may reply.");
      return;
    }
    if (!isAppsScriptEndpoint) {
      setSubmitStatus("error");
      setSubmitMsg("The enquiry endpoint is not configured right now. Please message us directly via WhatsApp.");
      return;
    }

    lockRef.current = true;
    setSubmitStatus("submitting");

    try {
      const selectedLabels = STEP_ONE_OPTIONS.filter((o) => selectedPaths.includes(o.id)).map(
        (o) => o.label,
      );
      const detailLines = [
        "[3-Step Consultation Enquiry]",
        `Looking For: ${selectedLabels.join(", ")}`,
        statementCat ? `Statement Category: ${statementCat}` : "",
        hasStatement && statementQty ? `Statement Quantity: ${statementQty}` : "",
        projectType ? `Project Type: ${projectType}` : "",
        projectCategories.length ? `Categories: ${projectCategories.join(", ")}` : "",
        projectScale ? `Approximate Scale: ${projectScale}` : "",
        customDims ? `Desired Dimensions: ${customDims}` : "",
        customFinish ? `Material / Finish Preference: ${customFinish}` : "",
        intendedUse ? `Intended Use: ${intendedUse}` : "",
        collectionQty ? `Collection Quantity: ${collectionQty}` : "",
        otherNotes ? `Requirement Notes: ${otherNotes}` : "",
        finalMessage.trim() ? `Message: ${finalMessage.trim()}` : "",
      ].filter(Boolean);

      const resolvedQty =
        (hasStatement && statementQty) ||
        projectScale ||
        collectionQty ||
        "To be discussed";

      const payload = {
        fullName: fullName.trim(),
        companyName: company.trim() || "Private / Not specified",
        email: email.trim(),
        country: country.trim(),
        buyerType: mapAppsScriptBuyerType(selectedPaths, intendedUse),
        category: mapAppsScriptCategory(projectCategories, statementCat),
        phone: whatsapp.trim(),
        quantity: resolvedQty.slice(0, 100),
        budget: "",
        details: detailLines.join("\n").slice(0, 5000),
        consent: "on",
        website: "",
      };

      const sig = JSON.stringify([
        payload,
        attachedFile ? `${attachedFile.name}:${attachedFile.size}` : "",
      ]);
      if (!requestIdRef.current || sigRef.current !== sig) {
        requestIdRef.current = createRequestId();
        sigRef.current = sig;
      }

      const fileBase64 = attachedFile ? await readFileAsBase64(attachedFile) : "";
      const transport = document.createElement("form");
      transport.method = "POST";
      transport.action = enquiryEndpoint;
      transport.target = frameName;
      transport.enctype = "application/x-www-form-urlencoded";
      transport.hidden = true;

      for (const [k, v] of Object.entries({
        ...payload,
        requestId: requestIdRef.current,
        fileName: attachedFile?.name || "",
        fileMimeType: attachedFile?.type || "",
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
        lockRef.current = false;
        setSubmitStatus("error");
        setSubmitMsg(
          "We couldn't confirm receipt of your enquiry. Please check your connection or message us via WhatsApp.",
        );
      }, 30000);
      transport.submit();
      window.setTimeout(() => transport.remove(), 60000);
    } catch {
      lockRef.current = false;
      setSubmitStatus("error");
      setSubmitMsg("We couldn't prepare your enquiry. Please try again or reach us via WhatsApp.");
    }
  }

  const selectedLabelsText = STEP_ONE_OPTIONS.filter((o) => selectedPaths.includes(o.id))
    .map((o) => o.label)
    .join(", ");
  const waHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hello Aavora Global, I'd like to discuss a furniture sourcing requirement.${
      selectedLabelsText ? ` Focus: ${selectedLabelsText}.` : ""
    }`,
  )}`;

  if (submitStatus === "success") {
    return (
      <div className="wizard-confirmation" role="status" aria-live="polite">
        <span className="wizard-step-badge">03 / 03 · ENQUIRY RECEIVED</span>
        <h3>Thank you. Your enquiry has reached our sourcing desk.</h3>
        <p>{submitMsg}</p>
        <div className="inline-actions">
          <button
            type="button"
            className="button button-forest-outline"
            onClick={() => {
              setSubmitStatus("idle");
              setSubmitMsg("");
              setStep(1);
              setAttachedFile(null);
              setFullName("");
              setEmail("");
              setCountry("");
              setWhatsapp("");
              setCompany("");
              setFinalMessage("");
              setConsent(false);
            }}
          >
            Start Another Enquiry
          </button>
          <a className="button button-forest" href={waHref} target="_blank" rel="noreferrer">
            <MessageCircle size={15} aria-hidden="true" /> Continue on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-shell">
      <iframe name={frameName} title="Consultation submission" hidden tabIndex={-1} aria-hidden="true" />

      {/* Progress Header */}
      <div className="wizard-progress-head">
        <div className="wizard-progress-meta">
          <span className="wizard-step-badge">0{step} / 03</span>
          <span className="wizard-step-label">
            {step === 1 && "What are you looking for?"}
            {step === 2 && "Tell us a little more"}
            {step === 3 && "Where can we reach you?"}
          </span>
        </div>
        <div className="wizard-progress-track" aria-hidden="true">
          <div className="wizard-progress-fill" style={{ width: `${(step / 3) * 100}%` }} />
        </div>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="wizard-panel">
          <p className="wizard-hint">Select one or more options that best match your requirement.</p>
          <div className="wizard-tiles-grid">
            {STEP_ONE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = selectedPaths.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  className={`wizard-tile${active ? " is-selected" : ""}`}
                  onClick={() => togglePath(opt.id)}
                >
                  <div className="wizard-tile-top">
                    <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                    <span className="wizard-tile-check" aria-hidden="true">
                      {active && <Check size={12} strokeWidth={2.5} />}
                    </span>
                  </div>
                  <strong>{opt.label}</strong>
                  <span>{opt.hint}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="wizard-panel wizard-fields-stack">
          <p className="wizard-hint">All details below are optional—share only what you have ready.</p>

          {hasStatement && (
            <div className="wizard-context-block">
              <h4>Statement Piece Details</h4>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="wiz-stmt-cat">Product category</label>
                  <select id="wiz-stmt-cat" value={statementCat} onChange={(e) => setStatementCat(e.target.value)}>
                    <option value="">Select category (optional)</option>
                    <option value="Coffee & Centre Tables">Coffee &amp; Centre Tables</option>
                    <option value="Console Tables">Console Tables</option>
                    <option value="Mirrors">Mirrors</option>
                    <option value="Cabinets & Chests">Cabinets &amp; Chests</option>
                    <option value="Dining & Side Tables">Dining &amp; Side Tables</option>
                    <option value="Bedside Tables">Bedside Tables</option>
                    <option value="Decorative Objects">Decorative Objects</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="wiz-stmt-qty">Approximate quantity</label>
                  <select id="wiz-stmt-qty" value={statementQty} onChange={(e) => setStatementQty(e.target.value)}>
                    <option value="1 piece">One piece</option>
                    <option value="2–5 pieces">2–5 pieces</option>
                    <option value="Custom quantity">Custom quantity</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {hasProject && (
            <div className="wizard-context-block">
              <h4>Project &amp; Hospitality Details</h4>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="wiz-proj-type">Project type</label>
                  <select id="wiz-proj-type" value={projectType} onChange={(e) => setProjectType(e.target.value)}>
                    <option value="">Select project type (optional)</option>
                    <option value="Private residence / villa">Private residence / villa</option>
                    <option value="Hotel / resort">Hotel / resort</option>
                    <option value="Restaurant / hospitality lounge">Restaurant / hospitality lounge</option>
                    <option value="Commercial interior">Commercial interior</option>
                    <option value="Boutique / retail showroom">Boutique / retail showroom</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="wiz-proj-scale">Approximate scale</label>
                  <select id="wiz-proj-scale" value={projectScale} onChange={(e) => setProjectScale(e.target.value)}>
                    <option value="">Select scale (optional)</option>
                    <option value="Single room selection">Single room selection</option>
                    <option value="Multi-room residence (6–20 pieces)">Multi-room residence (6–20 pieces)</option>
                    <option value="20+ pieces / BOQ schedule">20+ pieces / BOQ schedule</option>
                    <option value="Not decided yet">Not decided yet</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: "14px" }}>
                <span className="wizard-sub-label">Product categories of interest</span>
                <div className="industry-tags" style={{ marginTop: "8px" }}>
                  {PROJECT_CATEGORY_OPTIONS.map((cat) => {
                    const active = projectCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        className={`cat-pill${active ? " is-active" : ""}`}
                        onClick={() => toggleProjectCategory(cat)}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {hasCustom && (
            <div className="wizard-context-block">
              <h4>Custom Furniture Preferences</h4>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="wiz-custom-dims">Desired dimensions</label>
                  <input
                    id="wiz-custom-dims"
                    type="text"
                    placeholder="e.g. 160 × 45 × 80 cm (optional)"
                    value={customDims}
                    onChange={(e) => setCustomDims(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="wiz-custom-fin">Material or finish preference</label>
                  <input
                    id="wiz-custom-fin"
                    type="text"
                    placeholder="e.g. Walnut stain, Bone inlay ivory/black"
                    value={customFinish}
                    onChange={(e) => setCustomFinish(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {hasCollection && (
            <div className="wizard-context-block">
              <h4>Curated Collection Interest</h4>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="wiz-intended">Intended use</label>
                  <select id="wiz-intended" value={intendedUse} onChange={(e) => setIntendedUse(e.target.value)}>
                    <option value="">Select use (optional)</option>
                    <option value="Interior design studio">Interior design studio</option>
                    <option value="Retail showroom">Retail showroom</option>
                    <option value="Wholesale / distribution">Wholesale / distribution</option>
                    <option value="Private client / residence">Private client / residence</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="wiz-col-qty">Approximate quantity</label>
                  <input
                    id="wiz-col-qty"
                    type="text"
                    placeholder="e.g. 6–15 assorted pieces (optional)"
                    value={collectionQty}
                    onChange={(e) => setCollectionQty(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {(hasOther || (!hasStatement && !hasProject && !hasCustom && !hasCollection)) && (
            <div className="wizard-context-block">
              <div className="form-field">
                <label htmlFor="wiz-other-notes">Tell us briefly what you are sourcing</label>
                <textarea
                  id="wiz-other-notes"
                  rows={3}
                  placeholder="Share style, category, or questions (optional)"
                  value={otherNotes}
                  onChange={(e) => setOtherNotes(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="wiz-file">
              {hasProject ? "Optional BOQ, moodboard, or schedule upload (Max 5 MB)" : "Optional reference photograph, drawing, or moodboard (Max 5 MB)"}
            </label>
            <label className="upload-dropzone" htmlFor="wiz-file">
              <Upload size={16} aria-hidden="true" />
              <span>{attachedFile ? attachedFile.name : "Attach JPG, PNG, WebP, AVIF, or PDF (optional)"}</span>
              <input
                id="wiz-file"
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.avif,.pdf"
                className="sr-only"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <form ref={formRef} className="wizard-panel" onSubmit={handleSubmit} noValidate>
          <p className="wizard-hint">Tell us how our Jodhpur sourcing desk should reply.</p>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="wiz-name">Name <span aria-hidden="true">*</span></label>
              <input
                id="wiz-name"
                type="text"
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="wiz-email">Email <span aria-hidden="true">*</span></label>
              <input
                id="wiz-email"
                type="email"
                placeholder="you@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="wiz-country">Country <span aria-hidden="true">*</span></label>
              <select
                id="wiz-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              >
                <option value="">Select country</option>
                {COMMON_COUNTRIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="wiz-wa">WhatsApp (optional)</label>
              <input
                id="wiz-wa"
                type="tel"
                placeholder="+971 / +966 / +44"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
            </div>

            <div className="form-field field-full">
              <label htmlFor="wiz-company">Company or studio (optional)</label>
              <input
                id="wiz-company"
                type="text"
                placeholder="Design studio, boutique, or organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="form-field field-full">
              <label htmlFor="wiz-message">Message (optional)</label>
              <textarea
                id="wiz-message"
                rows={3}
                placeholder="Any extra context, timing, or delivery city..."
                value={finalMessage}
                onChange={(e) => setFinalMessage(e.target.value)}
              />
            </div>
          </div>

          <label className="consent-row" htmlFor="wiz-consent">
            <span className="consent-box">
              <input
                id="wiz-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
              />
              <span className="consent-mark" aria-hidden="true">
                <Check size={11} strokeWidth={2.4} />
              </span>
            </span>
            <span>I agree to be contacted by Aavora Global regarding this enquiry.</span>
          </label>
        </form>
      )}

      {(stepError || submitMsg) && (
        <p className="form-message" role="alert" style={{ marginTop: "14px" }}>
          {stepError || submitMsg}
        </p>
      )}

      {/* Navigation Footer */}
      <div className="wizard-nav-footer">
        <div className="wizard-nav-left">
          {step > 1 ? (
            <button type="button" className="card-btn-secondary" onClick={goBack} style={{ padding: "0 16px" }}>
              <ArrowLeft size={14} aria-hidden="true" /> Back
            </button>
          ) : (
            <a className="card-btn-secondary" href={waHref} target="_blank" rel="noreferrer" style={{ padding: "0 14px" }}>
              <MessageCircle size={14} aria-hidden="true" /> Quick WhatsApp
            </a>
          )}
        </div>

        <div className="wizard-nav-right">
          {step < 3 ? (
            <button type="button" className="button button-forest" onClick={goNext}>
              Continue <ArrowRight size={15} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              className="button button-dark"
              disabled={submitStatus === "submitting"}
              onClick={() => formRef.current?.requestSubmit()}
            >
              {submitStatus === "submitting" ? "Sending..." : "Send My Enquiry"}
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
