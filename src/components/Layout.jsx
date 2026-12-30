import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, Sprout, Sparkles, X } from "lucide-react";
import { useDivision } from "../context/DivisionContext";
import { BrandLockup } from "./BrandLogo";
import { WHATSAPP_BASE_URL, WHATSAPP_NUMBER_DISPLAY } from "./EnquiryForm";

const LUXURY_NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Brass Statues", to: "/luxury/brass" },
  {
    label: "Furniture",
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
];

const ESSENTIALS_TOP_NAV = [
  { label: "All Products", to: "/essentials" },
  { label: "Fresh Vegetables", to: "/essentials/fresh-vegetables" },
  { label: "Whole Spices", to: "/essentials/whole-spices" },
  { label: "Ground Spices", to: "/essentials/ground-spices" },
  { label: "Pulses & Rice", to: "/essentials/pulses-rice-oilseeds" },
  { label: "Bulk Orders", to: "/essentials/bulk-orders" },
  { label: "About Aavora", to: "/about" },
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
        private trade response log so our desk can respond to your sourcing request.
      </p>
      <Link className="text-link" to="/request-a-quote" onClick={() => dialogRef.current?.close()}>
        Submit an enquiry
      </Link>
    </dialog>
  );
}

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const { pathname, search } = useLocation();
  const { division, selectDivision, reopenEntrySelector } = useDivision();
  const switcherRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setSwitcherOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, search]);

  useEffect(() => {
    function onDocClick(e) {
      if (switcherRef.current && !switcherRef.current.contains(e.target)) {
        setSwitcherOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const isEssentials = division === "essentials";
  const navItems = isEssentials ? ESSENTIALS_TOP_NAV : LUXURY_NAV_ITEMS;
  const ctaTarget = isEssentials ? "/essentials/request-quotation" : "/request-a-quote";
  const ctaLabel = isEssentials ? "Request Quotation" : "Request a Quote";

  const hideFloatingWa =
    pathname === "/contact" ||
    pathname === "/request-a-quote" ||
    pathname === "/essentials/request-quotation";

  return (
    <div className={`division-shell ${isEssentials ? "theme-essentials" : "theme-luxury"}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className={`site-header${isEssentials ? " is-essentials-header" : " is-luxury-header"}`}>
        <div className="header-brand-cluster">
          <BrandLockup wordmarkOnly />

          {/* Persistent Category / Division Switcher Dropdown */}
          <div className="division-switcher" ref={switcherRef}>
            <button
              type="button"
              className={`division-switcher-trigger${isEssentials ? " is-essentials" : " is-luxury"}`}
              aria-haspopup="menu"
              aria-expanded={switcherOpen}
              onClick={() => setSwitcherOpen((o) => !o)}
            >
              {isEssentials ? <Sprout size={13} aria-hidden="true" /> : <Sparkles size={13} aria-hidden="true" />}
              <span>{isEssentials ? "Aavora Essentials" : "Aavora Luxury"}</span>
              <ChevronDown size={13} aria-hidden="true" />
            </button>

            {switcherOpen && (
              <div className="division-switcher-menu" role="menu" aria-label="Switch business division">
                <button
                  type="button"
                  role="menuitem"
                  className={`division-menu-item${!isEssentials ? " is-selected" : ""}`}
                  onClick={() => {
                    setSwitcherOpen(false);
                    selectDivision("luxury", { navigateToHome: true });
                  }}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <div>
                    <strong>Aavora Luxury</strong>
                    <span>Brass statues (₹1,600/kg), furniture &amp; décor</span>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className={`division-menu-item${isEssentials ? " is-selected" : ""}`}
                  onClick={() => {
                    setSwitcherOpen(false);
                    selectDivision("essentials", { navigateToHome: true });
                  }}
                >
                  <Sprout size={14} aria-hidden="true" />
                  <div>
                    <strong>Aavora Essentials</strong>
                    <span>Fresh Indian vegetables, whole &amp; ground spices</span>
                  </div>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="division-menu-item division-menu-reset"
                  onClick={() => {
                    setSwitcherOpen(false);
                    reopenEntrySelector();
                  }}
                >
                  <span>View Both Divisions Dialog</span>
                </button>
              </div>
            )}
          </div>
        </div>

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
            {navItems.map((item) =>
              item.children ? (
                <div key={item.to} className="nav-dropdown">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `nav-link${
                        isActive ||
                        pathname.startsWith("/collections") ||
                        pathname === "/saudi-tables" ||
                        pathname.startsWith("/catalogue")
                          ? " is-active"
                          : ""
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                  <div className="nav-submenu" role="menu" aria-label="Furniture submenu">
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
                  end={item.to === "/" || item.to === "/essentials"}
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
            <Link className="nav-cta" to={ctaTarget}>
              <span>{ctaLabel}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className={`site-footer${isEssentials ? " is-essentials-footer" : ""}`}>
        <div className="footer-main footer-main-expanded">
          <div className="footer-brand-block">
            <BrandLockup footer />
            <p>
              {isEssentials
                ? "Aavora Essentials — An Indian agricultural export division supplying global importers with fresh vegetables, whole spices, and ground spices."
                : "Aavora Luxury — International Indian craft house supplying handcrafted brass statues (₹1,600/kg), solid timber furniture, and bespoke interior accents."}
            </p>
            <div className="footer-division-pills">
              <button
                type="button"
                className={`footer-div-btn${!isEssentials ? " is-active" : ""}`}
                onClick={() => selectDivision("luxury", { navigateToHome: true })}
              >
                Aavora Luxury
              </button>
              <button
                type="button"
                className={`footer-div-btn${isEssentials ? " is-active" : ""}`}
                onClick={() => selectDivision("essentials", { navigateToHome: true })}
              >
                Aavora Essentials
              </button>
            </div>
          </div>

          <div className="footer-nav-block">
            <h2>Aavora Luxury</h2>
            <Link to="/" onClick={() => selectDivision("luxury", { navigateToHome: false })}>Luxury Overview</Link>
            <Link to="/furniture-export">Furniture Exports</Link>
            <Link to="/brass-export">Brass Export Hub</Link>
            <Link to="/luxury/brass">Indian Brass Portfolio (82)</Link>
            <a href="/catalogues/aavora-luxury-brass-export-catalogue.pdf" download="Aavora-Luxury-Indian-Brass-Export-Catalogue.pdf">
              Brass Export PDF
            </a>
            <Link to="/collections">Furniture Collections</Link>
            <Link to="/for-designers">For Designers</Link>
            <Link to="/request-a-quote">Furniture Quote</Link>
          </div>

          <div className="footer-nav-block">
            <h2>Aavora Essentials</h2>
            <Link to="/essentials">All Commodities</Link>
            <Link to="/spices-export">Spices Export Hub</Link>
            <Link to="/fresh-vegetables-export">Fresh Vegetables Hub</Link>
            <Link to="/agricultural-products-export">Agri Commodities Hub</Link>
            <Link to="/essentials/fresh-vegetables">Fresh Vegetables (24)</Link>
            <Link to="/essentials/whole-spices">Whole Spices (23)</Link>
            <Link to="/essentials/ground-spices">Ground Spices (12)</Link>
            <a href="/catalogues/aavora-essentials-agricultural-export-catalogue.pdf" download="Aavora-Essentials-Agricultural-Export-Catalogue.pdf">
              Essentials Export PDF
            </a>
          </div>

          <div className="footer-contact-block">
            <h2>Export Desk &amp; Guides</h2>
            <Link className="footer-contact-link" to="/guides">
              Sourcing Guides <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link className="footer-contact-link" to="/markets">
              Global Markets (UAE, UK, EU, US) <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link className="footer-contact-link" to="/contact">
              Contact &amp; Consultation <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <span style={{ marginTop: "6px" }}>Jodhpur, Rajasthan – India</span>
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
            <button
              type="button"
              className="privacy-link"
              style={{ textAlign: "left", marginTop: "6px" }}
              onClick={reopenEntrySelector}
            >
              Switch Division View
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aavora Global · Jodhpur, Rajasthan, India</span>
          <span className="footer-made">Aavora Luxury · Aavora Essentials</span>
          <button className="privacy-link" type="button" onClick={() => setPrivacyOpen(true)}>
            Privacy policy
          </button>
        </div>
      </footer>

      {!hideFloatingWa && (
        <a
          className="floating-whatsapp-btn"
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
            isEssentials
              ? "Hello Aavora Global (Aavora Essentials), I'd like to discuss fresh vegetable or Indian spice exports."
              : "Hello Aavora Global (Aavora Luxury), I'd like to discuss brass statues or handcrafted furniture.",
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
    </div>
  );
}
