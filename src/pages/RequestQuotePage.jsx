import { useSearchParams } from "react-router-dom";
import { Globe2, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import SeoHead from "../components/SeoHead";
import ConsultationWizard from "../components/ConsultationWizard";
import { WHATSAPP_BASE_URL, WHATSAPP_NUMBER_DISPLAY } from "../components/EnquiryForm";
import { IconText, PrimaryButton } from "../components/ui";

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
  const productParam = params.get("product") || "";
  const interestParam = params.get("interest") || "";
  const kindParam = params.get("kind") || "";
  const pathsParam = params.get("paths") || "";
  const defaultPaths = parseInitialPaths(pathsParam, kindParam, interestParam);

  return (
    <>
      <SeoHead
        title="Tell Us What You Have in Mind — Request a Sourcing Enquiry | Aavora Global"
        description="From one distinctive piece to a complete furnishing requirement, start a private 3-step furniture sourcing consultation with Aavora Global."
        path="/request-a-quote"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow">PRIVATE SOURCING CONSULTATION</p>
          <h1>Tell Us What You Have in Mind.</h1>
          <p>
            From one distinctive piece to a complete furnishing requirement, let&apos;s
            explore the possibilities.
          </p>
        </div>
      </section>

      <section className="contact-section section-pad">
        <div className="contact-intro">
          <p className="eyebrow">HOW THIS WORKS</p>
          <h2>A Quiet, Design-Led Enquiry Process</h2>
          <p>
            Share your requirement in three brief steps. Whether you need a single bone-inlay
            accent or a full hotel schedule, our Jodhpur sourcing desk confirms workshop
            feasibility and next steps directly.
          </p>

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
                  : "Hello Aavora Global, I'd like to discuss a furniture sourcing requirement.",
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
          <ConsultationWizard
            defaultPaths={defaultPaths}
            defaultProduct={productParam}
            formContext="Request a Quote"
          />
        </div>
      </section>
    </>
  );
}
