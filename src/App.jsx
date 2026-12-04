import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Check,
  Layers3,
  Globe2,
  Menu,
  Ruler,
  X,
} from "lucide-react";

const collections = [
  {
    number: "01",
    title: "Bedroom Furniture",
    description: "Considered pieces for restful, beautifully layered spaces.",
    pieces: "Beds · Wardrobes · Bedside tables · Dressers",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
    alt: "Warm, thoughtfully furnished bedroom with natural materials",
  },
  {
    number: "02",
    title: "Dining Furniture",
    description: "Gathering places shaped by material, proportion and detail.",
    pieces: "Dining tables · Dining chairs · Sideboards",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
    alt: "Sculptural dining table and chairs in a softly lit interior",
  },
  {
    number: "03",
    title: "Living Room Furniture",
    description: "Functional forms that make a room feel unmistakably yours.",
    pieces: "Coffee tables · Consoles · Cabinets · TV units",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    alt: "Refined living room with wood furniture and neutral upholstery",
  },
  {
    number: "04",
    title: "Contemporary Furniture",
    description: "A fresh interplay of clean lines and tactile materials.",
    pieces: "Wood and metal · Modern forms · Mixed materials",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    alt: "Contemporary interior with a mix of warm wood and modern finishes",
  },
  {
    number: "05",
    title: "Hospitality Furniture",
    description: "Furnishing concepts for welcoming, memorable destinations.",
    pieces: "Hotel bedrooms · Restaurants · Resorts",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    alt: "Serene hospitality interior with natural finishes",
  },
  {
    number: "06",
    title: "Bespoke Furniture",
    description: "Made-to-brief possibilities, tailored to your project.",
    pieces: "Custom designs · Dimensions · Finishes · Projects",
    image:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1000&q=80",
    alt: "Close-up of considered furniture details and natural materials",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description: "Tell us about your brief, references, quantities and destination.",
  },
  {
    number: "02",
    title: "Design & Material Discussion",
    description: "Explore dimensions, materials, finishes and design directions.",
  },
  {
    number: "03",
    title: "Manufacturing Coordination",
    description: "We coordinate your agreed specifications with manufacturing partners.",
  },
  {
    number: "04",
    title: "Quality Review & Delivery Coordination",
    description: "Review the agreed process and coordinate next steps for delivery.",
  },
];

const capabilities = [
  {
    icon: Globe2,
    title: "International B2B Sourcing",
    description: "A considered point of connection between global buyers and Indian makers.",
  },
  {
    icon: Ruler,
    title: "Custom Design Flexibility",
    description: "Furniture conversations shaped around your drawings, dimensions and brief.",
  },
  {
    icon: Layers3,
    title: "Multiple Material Options",
    description: "Discuss material combinations and finishes to suit your project direction.",
  },
  {
    icon: Handshake,
    title: "Direct Manufacturer Coordination",
    description: "We coordinate requirements with manufacturing partners in Jodhpur.",
  },
];

const buyerTypes = [
  "Furniture Importer",
  "Furniture Wholesaler",
  "Furniture Retailer",
  "Interior Designer",
  "Architect",
  "Hotel / Hospitality Business",
  "Furniture Distributor",
  "Other",
];

const furnitureCategories = [
  "Bedroom Furniture",
  "Dining Furniture",
  "Living Room Furniture",
  "Contemporary Furniture",
  "Hospitality Furniture",
  "Bespoke / Custom Furniture",
  "Multiple Categories",
];

const enquiryEndpoint = import.meta.env.VITE_ENQUIRY_API_URL?.trim();
const maxReferenceFileBytes = 5 * 1024 * 1024;
const allowedReferenceFileTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);
const isAppsScriptEndpoint = (() => {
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
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const configuredWhatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "");
const whatsappNumber =
  configuredWhatsappNumber && /^\d{8,15}$/.test(configuredWhatsappNumber)
    ? configuredWhatsappNumber
    : "";
const linkedInUrl = import.meta.env.VITE_LINKEDIN_URL?.trim();

function isAppsScriptResponseOrigin(origin) {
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

function createRequestId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error("Secure request IDs are unavailable in this browser.");
  }
  return Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function ContactLinks() {
  const safeLinkedInUrl =
    linkedInUrl && /^https:\/\/(www\.)?linkedin\.com\//i.test(linkedInUrl)
      ? linkedInUrl
      : "";

  return (
    <div className="flex flex-col gap-3 text-sm text-ink/75">
      {contactEmail ? (
        <a className="contact-link" href={`mailto:${contactEmail}`}>
          {contactEmail} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ) : (
        <p>Email contact to be configured</p>
      )}
      {whatsappNumber ? (
        <a
          className="contact-link"
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ) : (
        <p>WhatsApp contact to be configured</p>
      )}
      {safeLinkedInUrl ? (
        <a
          className="contact-link"
          href={safeLinkedInUrl}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ) : (
        <p>LinkedIn page to be configured</p>
      )}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [
    ["Home", "#home"],
    ["Collections", "#collections"],
    ["Custom Manufacturing", "#custom"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Aavora Global home" onClick={closeMenu}>
        <span className="brand-name">AAVORA</span>
        <span className="brand-sub">GLOBAL</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav
        id="primary-navigation"
        className={`primary-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Main navigation"
      >
        {navItems.map(([label, href]) => (
          <a href={href} key={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Enquire now <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=85"
        alt="Quiet, sunlit living space with sculptural furniture and natural finishes"
        fetchpriority="high"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow">Furniture sourcing · Jodhpur, India</p>
        <h1 id="hero-title">
          Luxury Furniture.
          <br />
          Crafted in India.
          <br />
          <span>Connected to the World.</span>
        </h1>
        <p className="hero-copy">
          Discover bespoke furniture sourcing and manufacturing capabilities
          from Jodhpur, Rajasthan. We connect global buyers with Indian
          craftsmanship through customized furniture solutions.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#collections">
            Explore collections <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-outline" href="#contact">
            Send an enquiry <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to about Aavora Global">
        <span>Discover Aavora</span>
        <ArrowDown size={15} aria-hidden="true" />
      </a>
      <p className="image-credit">Editorial imagery · representative of design direction</p>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="about-mark" aria-hidden="true">
        AG
      </div>
      <div className="about-copy">
        <p className="eyebrow">A thoughtful point of connection</p>
        <h2>Connecting Indian craftsmanship with global spaces.</h2>
        <div className="about-body">
          <p>
            Aavora Global is an India-based furniture sourcing and trade agency
            connecting international buyers with manufacturing partners in
            Jodhpur, Rajasthan.
          </p>
          <p>
            We help furniture importers, retailers, interior designers and
            hospitality businesses source custom furniture designed around
            their requirements.
          </p>
          <p>
            From individual furniture pieces to coordinated furnishing
            projects, we facilitate product sourcing, customization and
            manufacturer coordination.
          </p>
        </div>
        <a className="text-link" href="#custom">
          How we work <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section className="collections-section section-pad" id="collections">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Furniture, considered</p>
          <h2>Spaces begin with<br />the right pieces.</h2>
        </div>
        <p className="section-intro">
          Explore the categories we can help you source and customize with
          manufacturing partners.
        </p>
      </div>
      <div className="collection-grid">
        {collections.map((item) => (
          <article className="collection-card" key={item.number}>
            <a className="collection-image-wrap" href="#contact" aria-label={`Enquire about ${item.title}`}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span className="collection-number">{item.number}</span>
              <span className="collection-arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </a>
            <div className="collection-info">
              <div className="collection-title-line">
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
              <span className="collection-pieces">{item.pieces}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="photo-disclaimer">
        Editorial photographs illustrate design directions and are not represented as products made by our partners.
      </p>
    </section>
  );
}

function CustomManufacturing() {
  return (
    <section className="custom-section" id="custom">
      <div className="custom-image">
        <img
          src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=82"
          alt="Hand-finished wood furniture detail in a calm interior"
          loading="lazy"
        />
        <div className="image-caption">
          <span>01 / 04</span>
          <span>Made around your vision</span>
        </div>
      </div>
      <div className="custom-content">
        <p className="eyebrow">A collaborative process</p>
        <h2>Made around<br />your vision.</h2>
        <p className="custom-copy">
          We facilitate custom furniture sourcing based on your design
          references, material preferences, dimensions and finishing
          requirements.
        </p>
        <p className="custom-copy">
          Whether you are sourcing for a residential project, retail collection
          or hospitality space, we help coordinate with manufacturing partners
          to develop furniture around your specifications.
        </p>
        <div className="process-list">
          {steps.map((step) => (
            <div className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <a className="text-link" href="#contact">
          Start a conversation <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function WhyAavora() {
  return (
    <section className="why-section section-pad">
      <div className="why-heading">
        <p className="eyebrow">The Aavora approach</p>
        <h2>Good work begins<br />with good understanding.</h2>
      </div>
      <div className="capability-grid">
        {capabilities.map((item, index) => {
          const Icon = typeof item.icon === "string" ? null : item.icon;
          return (
            <article className="capability-card" key={item.title}>
              <span className="capability-number">0{index + 1}</span>
              <div className="capability-icon" aria-hidden="true">
                {Icon ? <Icon size={20} strokeWidth={1.4} /> : <span className="material-symbol">✳</span>}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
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

function EnquiryForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const submissionLock = useRef(false);
  const formRef = useRef(null);
  const requestIdRef = useRef("");
  const requestSignatureRef = useRef("");
  const timeoutRef = useRef(null);
  const frameName = `aavora-response-${useId().replace(/:/g, "")}`;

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
        setMessage("Thank you. Your enquiry has been saved to our response sheet.");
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
        "The Google Sheets connection isn't configured yet, so your details were not sent.",
      );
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
      const signature = JSON.stringify(
        [...formData.entries()].map(([key, value]) => [
          key,
          value instanceof File
            ? `${value.name}:${value.size}:${value.lastModified}`
            : value,
        ]),
      );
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

      for (const [key, value] of formData.entries()) {
        if (typeof value !== "string" || key === "referenceImage") continue;
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        transportForm.appendChild(input);
      }

      const transportFields = {
        requestId: requestIdRef.current,
        fileName: referenceFile?.name || "",
        fileMimeType: referenceFile?.type || "",
        fileBase64,
      };
      for (const [key, value] of Object.entries(transportFields)) {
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
          "We couldn't confirm whether your enquiry reached the sheet. Please wait before retrying to avoid duplicate entries.",
        );
      }, 30000);
      transportForm.submit();
      window.setTimeout(() => transportForm.remove(), 60000);
    } catch {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
      setStatus("error");
      submissionLock.current = false;
      setMessage("We couldn't prepare your enquiry. Nothing was sent; please try again.");
    }
  }

  return (
    <>
      <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <Field label="Full name" name="fullName" required autoComplete="name" />
        <Field label="Company name" name="companyName" required autoComplete="organization" />
        <Field
          label="Business email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@company.com"
        />
        <Field label="Country" name="country" required autoComplete="country-name" />
        <Field label="Buyer type" name="buyerType" required>
          <select id="buyerType" name="buyerType" required defaultValue="">
            <option value="" disabled>Select buyer type</option>
            {buyerTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </Field>
        <Field label="Furniture category" name="category" required>
          <select id="category" name="category" required defaultValue="">
            <option value="" disabled>Select a category</option>
            {furnitureCategories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </Field>
        <Field label="WhatsApp / phone number" name="phone" type="tel" autoComplete="tel" />
        <Field label="Estimated order quantity" name="quantity" placeholder="e.g. 40 pieces" />
        <Field label="Budget range" name="budget" placeholder="Optional" />
        <Field label="Reference image or design" name="referenceImage">
          <input
            id="referenceImage"
            name="referenceImage"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.avif,.pdf"
            className="file-input"
          />
          <span className="upload-note">
            Files up to 5 MB are saved to your restricted Google Drive folder; a link is added to the sheet.
          </span>
        </Field>
        <Field label="Enquiry details" name="details" required className="field-full">
          <textarea
            id="details"
            name="details"
            required
            rows="5"
            placeholder="Tell us about the pieces, project, materials or finishes you have in mind."
          />
        </Field>
      </div>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" />
      </div>
      <label className="consent-row" htmlFor="consent">
        <input id="consent" name="consent" type="checkbox" required />
        <span>I agree to be contacted about this enquiry.</span>
      </label>
      {!isAppsScriptEndpoint && (
        <p className="integration-note">
          Google Sheets responses are not active until the Apps Script endpoint is configured.
        </p>
      )}
      <div className="form-submit-row">
        <button className="button button-dark" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting…" : "Submit enquiry"}
          {status === "success" ? <Check size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
        </button>
        <p className="form-required-note">Fields marked * are required.</p>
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

function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-intro">
        <p className="eyebrow">For importers, designers & project teams</p>
        <h2>Let’s discuss your furniture requirements.</h2>
        <p>
          Tell us what you are looking to source. Our team will review your
          requirements and get back to you.
        </p>
        <div className="contact-location">
          <span className="location-dot" />
          <div>
            <strong>Aavora Global</strong>
            <span>Jodhpur, Rajasthan, India</span>
          </div>
        </div>
        <ContactLinks />
      </div>
      <div className="contact-form-wrap">
        <EnquiryForm />
      </div>
    </section>
  );
}

function PrivacyDialog({ onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      className="privacy-dialog"
      ref={dialogRef}
      aria-labelledby="privacy-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <button
        className="dialog-close"
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label="Close privacy information"
        autoFocus
      >
        <X size={19} />
      </button>
      <p className="eyebrow">Privacy information</p>
      <h2 id="privacy-title">Your enquiry details</h2>
      <p>
        When configured, your enquiry details are sent to Aavora Global’s
        response spreadsheet so the team can review and reply. This website
        does not store form entries in the browser.
      </p>
      <p>
        If you attach a reference file, it is saved in the script owner’s
        Google Drive and a link is added to the spreadsheet. The script does
        not make files public; Drive permissions control who can open them.
        Data retention and a privacy contact should be confirmed before launch.
      </p>
      {contactEmail && <a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>}
    </dialog>
  );
}

function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="brand brand-footer" href="#home" aria-label="Aavora Global home">
              <span className="brand-name">AAVORA</span>
              <span className="brand-sub">GLOBAL</span>
            </a>
            <p>
              An India-based furniture sourcing and trade agency connecting
              global buyers with manufacturing partners in Jodhpur.
            </p>
          </div>
          <div className="footer-nav-block">
            <h2>Explore</h2>
            <a href="#collections">Collections</a>
            <a href="#custom">Custom manufacturing</a>
            <a href="#about">About Aavora</a>
            <a href="#contact">Enquire now</a>
          </div>
          <div className="footer-contact-block">
            <h2>Get in touch</h2>
            <span>Jodhpur, Rajasthan, India</span>
            <ContactLinks />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aavora Global</span>
          <span className="footer-made">Luxury furniture. Crafted in India.</span>
          <button className="privacy-link" type="button" onClick={() => setPrivacyOpen(true)}>
            Privacy policy
          </button>
        </div>
      </footer>
      {privacyOpen && <PrivacyDialog onClose={() => setPrivacyOpen(false)} />}
    </>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Collections />
        <CustomManufacturing />
        <WhyAavora />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
