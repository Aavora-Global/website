import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { CATALOGUE_CATEGORIES } from "../data/catalogue";
import { BrandLockup } from "./BrandLogo";
import { WHATSAPP_BASE_URL, WHATSAPP_NUMBER_DISPLAY } from "./EnquiryForm";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  {
    label: "Collections",
    to: "/collections",
    children: [
      { label: "All Collections", to: "/collections" },
      { label: "Bone Inlay", to: "/collections/bone-inlay" },
      { label: "Mother of Pearl", to: "/collections/mother-of-pearl" },
      { label: "Statement Pieces", to: "/collections/statement-pieces" },
      { label: "Designer Furniture", to: "/collections/designer-furniture" },
      { label: "Saudi Table Collection", to: "/saudi-tables" },
      { label: "Digital Catalogue", to: "/catalogue" },
    ],
  },
  { label: "For Designers", to: "/for-designers" },
  { label: "Custom Sourcing", to: "/custom-sourcing" },
  { label: "Project Sourcing", to: "/project-sourcing" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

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
        When submitted, your enquiry details are recorded in Aavora Global’s
        private response sheet so our trade team can review and respond to your
        sourcing request. This website does not store form entries locally in the browser.
      </p>
      <p>
        If you attach a reference image or drawing, it is stored privately in
        our enquiry drive folder for review alongside your project brief.
      </p>
      <Link className="text-link" to="/request-a-quote" onClick={() => dialogRef.current?.close()}>
        Submit an enquiry
      </Link>
    </dialog>
  );
}

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const { pathname, search } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, search]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <BrandLockup wordmarkOnly />

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="nav-links-group">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.to} className="nav-dropdown">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `nav-link${
                        isActive || pathname.startsWith("/collections") || pathname === "/saudi-tables" || pathname.startsWith("/catalogue")
                          ? " is-active"
                          : ""
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                  <div className="nav-submenu" role="menu" aria-label="Collections submenu">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        role="menuitem"
                        className={`nav-submenu-link${pathname === sub.to ? " is-active" : ""}`}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `nav-link${
                      isActive || (item.to === "/for-designers" && pathname === "/designers")
                        ? " is-active"
                        : ""
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </div>
          <div className="nav-cta-group">
            <Link className="nav-cta" to="/request-a-quote">
              Request a Quote <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="footer-main footer-main-expanded">
          <div className="footer-brand-block">
            <BrandLockup footer />
            <p>
              An India-based furniture sourcing and trade intermediary connecting
              international buyers, retailers, designers, and hospitality projects
              with curated furniture collections from India.
            </p>
          </div>

          <div className="footer-nav-block">
            <h2>Explore</h2>
            <Link to="/">Home</Link>
            <Link to="/collections">Collections</Link>
            <Link to="/for-designers">For Designers</Link>
            <Link to="/custom-sourcing">Custom Sourcing</Link>
            <Link to="/project-sourcing">Project Sourcing</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-nav-block">
            <h2>Collections</h2>
            <Link to="/collections/bone-inlay">Bone Inlay</Link>
            <Link to="/collections/mother-of-pearl">Mother of Pearl</Link>
            <Link to="/collections/statement-pieces">Statement Pieces</Link>
            <Link to="/collections/designer-furniture">Designer Furniture</Link>
            <Link to="/saudi-tables">Saudi Tables</Link>
            <Link to="/catalogue">Full Catalogue</Link>
          </div>

          <div className="footer-contact-block">
            <h2>Trade Desk</h2>
            <span>Jodhpur, Rajasthan – India</span>
            <a className="footer-contact-link" href="https://aavoraglobal.in">
              https://aavoraglobal.in <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              className="footer-contact-link"
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={13} aria-hidden="true" />
              WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
            </a>
            <Link className="footer-contact-link" to="/request-a-quote">
              Request a Quote <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aavora Global · Jodhpur, Rajasthan, India</span>
          <span className="footer-made">Furniture sourcing from India.</span>
          <button
            className="privacy-link"
            type="button"
            onClick={() => setPrivacyOpen(true)}
          >
            Privacy policy
          </button>
        </div>
      </footer>

      {pathname !== "/contact" && pathname !== "/request-a-quote" && (
        <a
          className="floating-whatsapp-btn"
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
            "Hello Aavora Global, I'd like to discuss a furniture sourcing requirement."
          )}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Quick WhatsApp enquiry with Aavora Global"
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      )}

      {privacyOpen && <PrivacyDialog onClose={() => setPrivacyOpen(false)} />}
    </>
  );
}
