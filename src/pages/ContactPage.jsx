import { ArrowUpRight, Globe2, Mail, MapPin, MessageCircle } from "lucide-react";
import SeoHead from "../components/SeoHead";
import { BrandLockup } from "../components/BrandLogo";
import EnquiryForm, {
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from "../components/EnquiryForm";

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Aavora Global"
        description="Contact Aavora Global in Jodhpur, Rajasthan, India for international furniture sourcing enquiries via web form, official email, or WhatsApp."
        path="/contact"
      />

      <section className="page-hero-band">
        <div className="page-hero-inner">
          <p className="eyebrow hero-eyebrow">International Trade Enquiries</p>
          <h1>Discuss Your Sourcing Requirements</h1>
          <p>
            Share your target furniture categories, selected catalogue pieces,
            dimensions, or project quantities. Our team in Jodhpur will review your
            brief and coordinate next steps.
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
            International furniture sourcing and trade intermediary serving buyers
            across the UAE, United Kingdom, United States, Europe, and global markets.
          </p>

          <div className="contact-details-stack">
            <div className="contact-detail-row">
              <MapPin size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Location</strong>
                <span>Jodhpur, Rajasthan, India</span>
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
              <Mail size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>Official Email</strong>
                <a className="contact-link" href="mailto:rudrapratap@aavoraglobal.in">
                  rudrapratap@aavoraglobal.in <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="contact-detail-row">
              <MessageCircle size={16} className="contact-detail-icon" aria-hidden="true" />
              <div>
                <strong>WhatsApp</strong>
                <a
                  className="contact-link"
                  href={WHATSAPP_BASE_URL}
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
                "Hello Aavora Global, I would like to discuss furniture sourcing requirements.",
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
          <h3 className="form-section-title">Business Enquiry Form</h3>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
