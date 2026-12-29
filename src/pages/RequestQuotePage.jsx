import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Globe2, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import SeoHead from "../components/SeoHead";
import ConsultationWizard from "../components/ConsultationWizard";
import ExportEnquiryForm from "../components/ExportEnquiryForm";
import { WHATSAPP_BASE_URL, WHATSAPP_NUMBER_DISPLAY } from "../components/EnquiryForm";
import { IconText, PrimaryButton } from "../components/ui";
import { useDivision } from "../context/DivisionContext";

function parseInitialPaths(rawPaths, kindParam, interestParam) {
  if (rawPaths) {
    const parsed = rawPaths.split(",").map((s) => s.trim()).filter(Boolean);
    if (parsed.length > 0) return parsed;
  }
  const combined = `${kindParam} ${interestParam}`.toLowerCase();
  if (combined.includes("custom")) return ["custom"];
  if (combined.includes("project") || combined.includes("hospitality")) return ["project", "hospitality"];
  if (combined.includes("collection") || combined.includes("batch")) return ["collection"];
  return ["statement"];
}

export default function RequestQuotePage() {
  const [params] = useSearchParams();
  const { division } = useDivision();
  const productParam = params.get("product") || "";
  const interestParam = params.get("interest") || "";
  const kindParam = params.get("kind") || "";
  const pathsParam = params.get("paths") || "";
  const modeParam = params.get("mode") || "";
  const [enquiryMode, setEnquiryMode] = useState(
    modeParam === "export" || division === "essentials" ? "export" : "consultation",
  );
  const defaultPaths = parseInitialPaths(pathsParam, kindParam, interestParam);

  return (
    <>
      <SeoHead
        title="Tell Us What You Have in Mind — Request a Sourcing Enquiry | Aavora Global"
        description="Submit a consultation enquiry or multi-product FOB/CIF/CFR export quotation across Aavora Luxury (brass & furniture) and Aavora Essentials (vegetables & spices)."
        path="/request-a-quote"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow">PRIVATE SOURCING CONSULTATION &amp; EXPORT DESK</p>
          <h1>Tell Us What You Have in Mind.</h1>
          <p>
            From one distinctive piece to a complete furnishing requirement or bulk agricultural
            shipment, let&apos;s explore the possibilities.
          </p>
        </div>
      </section>

      <section className="contact-section section-pad">
        <div className="contact-intro">
          <p className="eyebrow">CHOOSE ENQUIRY FORMAT</p>
          <h2>A Quiet, Design-Led Enquiry Process</h2>
          <p>
            Use our 3-step consultation wizard for quick furniture &amp; custom enquiries, or switch
            to the multi-product export quotation form to specify grades, packaging, destination port,
            and FOB/CIF/CFR Incoterms.
          </p>

          <div className="quote-mode-toggle" role="tablist" aria-label="Enquiry form format">
            <button
              type="button"
              role="tab"
              aria-selected={enquiryMode === "consultation"}
              className={`cat-pill${enquiryMode === "consultation" ? " is-active" : ""}`}
              onClick={() => setEnquiryMode("consultation")}
            >
              3-Step Consultation
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={enquiryMode === "export"}
              className={`cat-pill${enquiryMode === "export" ? " is-active" : ""}`}
              onClick={() => setEnquiryMode("export")}
            >
              Multi-Product Export Quote (FOB/CIF/CFR)
            </button>
          </div>

          <div className="contact-details-stack" style={{ marginTop: "24px" }}>
            <div className="contact-detail-row">
              <MapPin size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Sourcing Desk</strong>
                <span>Jodhpur, Rajasthan – India</span>
              </div>
            </div>
            <div className="contact-detail-row">
              <Globe2 size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Website</strong>
                <a className="contact-link" href="https://aavoraglobal.in">
                  https://aavoraglobal.in <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-wa-cta">
            <PrimaryButton
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                productParam
                  ? `Hello Aavora Global, I'd like to discuss sourcing: ${productParam}.`
                  : "Hello Aavora Global, I'd like to discuss a furniture or commodity sourcing requirement.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <IconText icon={MessageCircle} iconSize={15}>
                WhatsApp {WHATSAPP_NUMBER_DISPLAY}
              </IconText>
            </PrimaryButton>
          </div>
        </div>

        <div className="contact-form-wrap">
          {productParam ? (
            <p className="eyebrow" style={{ marginBottom: "14px" }}>
              Selected Piece: {productParam}
            </p>
          ) : null}

          {enquiryMode === "consultation" ? (
            <ConsultationWizard
              defaultPaths={defaultPaths}
              defaultProduct={productParam}
              formContext="Request a Quote"
            />
          ) : (
            <ExportEnquiryForm
              divisionMode={division === "essentials" ? "essentials" : "luxury"}
              initialSelectedProducts={productParam ? [productParam] : []}
            />
          )}
        </div>
      </section>
    </>
  );
}
