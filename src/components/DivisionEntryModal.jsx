import { useEffect } from "react";
import { ArrowRight, Leaf, Sparkles } from "lucide-react";
import { useDivision } from "../context/DivisionContext";

export default function DivisionEntryModal() {
  const { showEntryGate, selectDivision } = useDivision();

  useEffect(() => {
    if (!showEntryGate) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showEntryGate]);

  if (!showEntryGate) return null;

  return (
    <div
      className="entry-gate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-gate-title"
    >
      <div className="entry-gate-shell">
        <div className="entry-gate-header">
          <div className="brand brand-wordmark entry-gate-wordmark">
            <span className="brand-name">AAVORA</span>
            <span className="brand-sub">GLOBAL</span>
          </div>
          <p className="entry-gate-kicker">INTERNATIONAL MULTI-DIVISION EXPORT HOUSE · INDIA</p>
          <h2 id="entry-gate-title">
            Welcome to Aavora Global. What are you looking for?
          </h2>
          <p className="entry-gate-sub">
            Select your sourcing division to enter a dedicated B2B trade catalog. You can
            switch divisions anytime from the header.
          </p>
        </div>

        <div className="entry-gate-cards">
          {/* Card 1: Aavora Luxury */}
          <article className="entry-card entry-card-luxury">
            <div className="entry-card-media">
              <img
                src="/images/luxury/luxury-entry-hero.webp"
                alt="Aavora Luxury — antique gold brass sculptures and handcrafted timber furniture"
              />
              <span className="entry-card-tag entry-tag-luxury">
                <Sparkles size={13} aria-hidden="true" />
                DIVISION 01 · CRAFTSMANSHIP &amp; DÉCOR
              </span>
            </div>

            <div className="entry-card-body">
              <h2>Aavora Luxury</h2>
              <p>
                Premium Indian craftsmanship, brass statues, handcrafted furniture and home décor.
              </p>
              <ul className="entry-card-points">
                <li>Brass Buddha, Nataraja, Ganesha &amp; Sculptures (₹1,600/kg)</li>
                <li>Solid Wood Dining, Coffee &amp; Console Tables, Cabinets &amp; Beds</li>
                <li>Interior Designers · Hospitality · Furniture Wholesalers</li>
              </ul>
              <button
                type="button"
                className="entry-explore-btn entry-btn-luxury"
                onClick={() => selectDivision("luxury", { navigateToHome: true })}
              >
                <span>Explore Aavora Luxury</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 2: Aavora Essentials */}
          <article className="entry-card entry-card-essentials">
            <div className="entry-card-media">
              <img
                src="/images/essentials/essentials-entry-hero.webp"
                alt="Aavora Essentials — fresh Indian agricultural vegetables, whole spices, and ground spices"
              />
              <span className="entry-card-tag entry-tag-essentials">
                <Leaf size={13} aria-hidden="true" />
                DIVISION 02 · AGRICULTURAL EXPORTS
              </span>
            </div>

            <div className="entry-card-body">
              <h2>Aavora Essentials</h2>
              <p>
                Fresh Indian vegetables, whole spices, ground spices and agricultural commodities.
              </p>
              <ul className="entry-card-points">
                <li>Fresh Vegetables: Red Onions, Potatoes, Chillies, Okra, Garlic, Ginger</li>
                <li>Indian Spices: Whole &amp; Ground Chilies, Turmeric, Cumin, Pepper, Cardamom</li>
                <li>FOB · CIF · CFR Export Supply in USD/MT</li>
              </ul>
              <button
                type="button"
                className="entry-explore-btn entry-btn-essentials"
                onClick={() => selectDivision("essentials", { navigateToHome: true })}
              >
                <span>Explore Aavora Essentials</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
