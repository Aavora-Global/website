import { ArrowUpRight, Globe2, MapPin, MessageCircle } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { BrandLockup } from "../components/BrandLogo";
import ConsultationWizard from "../components/ConsultationWizard";
import {
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from "../components/EnquiryForm";

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Let's Find the Right Piece — Contact Aavora Global"
        description="Start a three-step consultation enquiry with Aavora Global in Jodhpur, Rajasthan for bespoke furniture, statement pieces, small batches, or hospitality projects."
        path="/contact"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">PRIVATE SOURCING CONSULTATION</p>
          <h1>Let&apos;s Find the Right Piece.</h1>
          <p>
            Tell us what you have in mind. Whether it is one distinctive piece or a
            complete project, we&apos;ll help you explore the possibilities.
          </p>
        </div>
      </section>

      <section className="contact-section section-pad">
        <div className="contact-intro">
          <p className="eyebrow">Direct Trade Desk</p>
          <div className="contact-brand-header">
            <BrandLockup staticBlock />
            <h2 className="sr-only">AAVORA GLOBAL</h2>
          </div>
          <p>
            International furniture and artisanal sourcing partner serving interior
            designers, architects, hospitality buyers, retailers, and private project
            clients worldwide.
          </p>

          <div className="contact-details-stack">
            <div className="contact-detail-row">
              <MapPin size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Location</strong>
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

            <div className="contact-detail-row">
              <MessageCircle size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>WhatsApp</strong>
                <a
                  className="contact-link"
                  href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                    "Hello Aavora Global, I'd like to discuss a furniture sourcing requirement.",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {WHATSAPP_NUMBER_DISPLAY} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-wa-cta">
            <a
              className="button button-forest"
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                "Hello Aavora Global, I'd like to discuss a furniture sourcing requirement.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Start WhatsApp Conversation
            </a>
          </div>
        </div>

        <div className="contact-form-wrap">
          <ConsultationWizard />
        </div>
      </section>
    </>
  );
}
