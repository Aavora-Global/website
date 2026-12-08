import { Link } from "react-router-dom";

export const OFFICIAL_LOGO_SRC = "/images/aavora-logo.png";
export const OFFICIAL_MARK_SRC = "/images/aavora-mark.png";

export function BrandLockup({ footer = false, staticBlock = false, wordmarkOnly = false }) {
  if (wordmarkOnly || footer) {
    if (staticBlock) {
      return (
        <div className="brand brand-wordmark brand-static">
          <span className="brand-name">AAVORA</span>
          <span className="brand-sub">GLOBAL</span>
        </div>
      );
    }
    return (
      <Link
        className={footer ? "brand brand-wordmark brand-footer" : "brand brand-wordmark"}
        to="/"
        aria-label="Aavora Global home"
      >
        <span className="brand-name">AAVORA</span>
        <span className="brand-sub">GLOBAL</span>
      </Link>
    );
  }

  const markClass = footer
    ? "brand-mark-img brand-mark-footer"
    : "brand-mark-img";

  const content = (
    <>
      <img
        src={OFFICIAL_MARK_SRC}
        alt=""
        aria-hidden="true"
        className={markClass}
      />
      <span className="brand-text">
        <span className="brand-name">AAVORA</span>
        <span className="brand-sub">GLOBAL</span>
      </span>
    </>
  );

  if (staticBlock) {
    return <div className="brand brand-static">{content}</div>;
  }

  return (
    <Link
      className={footer ? "brand brand-footer" : "brand"}
      to="/"
      aria-label="Aavora Global home"
    >
      {content}
    </Link>
  );
}

export function BrandShowcasePanel() {
  return (
    <div className="about-mark">
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Aavora Global monogram"
        className="about-mark-img"
      />
    </div>
  );
}
