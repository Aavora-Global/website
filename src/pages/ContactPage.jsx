import { ArrowUpRight, Globe2, Mail, MapPin, MessageCircle } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { BrandLockup } from "../components/BrandLogo";
import ConsultationWizard from "../components/ConsultationWizard";
import {
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from "../components/EnquiryForm";

export default function ContactPage() {
  const verifiedEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
  return (
    <>
      <SeoHead
        title="Contact Aavora Global | India Export & Sourcing Trade Desk"
        description="Contact Aavora Global in Jodhpur, India for B2B quotations across furniture, Indian brass handicrafts, spices, fresh vegetables, and agricultural exports."
        path="/contact"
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
          <p className="eyebrow">Direct Trade Desk</p>
          <div className="contact-brand-header">
            <BrandLockup staticBlock wordmarkOnly />
            <h2 className="sr-only">AAVORA GLOBAL</h2>
          </div>
          <p>
            International export and sourcing partner for furniture, Indian brass
            handicrafts, spices, fresh vegetables, and agricultural commodities—serving
            global importers, interior designers, hospitality buyers, and wholesalers.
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
                    "Hello Aavora Global, I'd like to discuss an export or sourcing requirement.",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {WHATSAPP_NUMBER_DISPLAY} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            {verifiedEmail ? (
              <div className="contact-detail-row">
                <Mail size={16} className="contact-detail-icon" aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <a className="contact-link" href={`mailto:${verifiedEmail}`}>
                    {verifiedEmail} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : null}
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
