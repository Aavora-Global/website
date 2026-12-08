import { Link, NavLink } from "react-router-dom";
import { Check } from "lucide-react";

/** Inline icon + text wrapper enforcing uniform flex vertical centering and gap. */
export function IconText({ icon: Icon, iconSize = 15, className = "", children }) {
  return (
    <span className={`ui-icon-text${className ? ` ${className}` : ""}`}>
      {Icon ? <Icon size={iconSize} strokeWidth={1.65} aria-hidden="true" className="ui-icon-svg" /> : null}
      <span>{children}</span>
    </span>
  );
}

/** Primary action button/link with uniform height, horizontal padding, and centered flex layout. */
export function PrimaryButton({
  to,
  href,
  type = "button",
  tone = "forest",
  className = "",
  children,
  ...rest
}) {
  const toneClass =
    tone === "dark" ? "button-dark" : tone === "light" ? "button-light" : "button-forest";
  const classes = `button ${toneClass}${className ? ` ${className}` : ""}`;

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} type={type} {...rest}>
      {children}
    </button>
  );
}

/** Secondary action button/link matching PrimaryButton height and baseline alignment. */
export function SecondaryButton({
  to,
  href,
  type = "button",
  tone = "forest-outline",
  className = "",
  children,
  ...rest
}) {
  const toneClass = tone === "light-outline" ? "button-outline" : "button-forest-outline";
  const classes = `button ${toneClass}${className ? ` ${className}` : ""}`;

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} type={type} {...rest}>
      {children}
    </button>
  );
}

/** Standardized editorial section header enforcing consistent margins and visual hierarchy. */
export function SectionHeading({
  eyebrow,
  title,
  id,
  intro,
  action,
  className = "",
}) {
  return (
    <div className={`section-heading${className ? ` ${className}` : ""}`}>
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <h2 id={id}>{title}</h2> : null}
      </div>
      {intro || action ? (
        <div className="section-heading-aside">
          {intro ? <p className="section-intro">{intro}</p> : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}

/** Consistent navigation link component for headers, submenus, and footers. */
export function NavigationLink({
  to,
  href,
  end,
  nav = false,
  className = "",
  children,
  ...rest
}) {
  const classes = `ui-nav-link${className ? ` ${className}` : ""}`;
  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }
  if (nav) {
    return (
      <NavLink className={classes} to={to} end={end} {...rest}>
        {children}
      </NavLink>
    );
  }
  return (
    <Link className={classes} to={to} {...rest}>
      {children}
    </Link>
  );
}

/** Large selectable requirement tile for the 3-step ConsultationWizard. */
export function EnquiryOption({
  label,
  hint,
  icon: Icon,
  selected = false,
  onToggle,
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`wizard-tile${selected ? " is-selected" : ""}`}
      onClick={onToggle}
    >
      <div className="wizard-tile-top">
        {Icon ? <Icon size={18} strokeWidth={1.55} aria-hidden="true" /> : <span />}
        <span className="wizard-tile-check" aria-hidden="true">
          {selected ? <Check size={12} strokeWidth={2.6} /> : null}
        </span>
      </div>
      <strong>{label}</strong>
      <span>{hint}</span>
    </button>
  );
}
