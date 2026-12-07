import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import SeoHead from "../components/SeoHead";
import ProductCard from "../components/ProductCard";
import QuoteModal from "../components/QuoteModal";
import {
  activeProducts,
  CATALOGUE_CATEGORIES,
  matchesMaterialFilter,
  MATERIAL_FILTERS,
} from "../data/catalogue";

export default function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [quoteProduct, setQuoteProduct] = useState(null);

  const selectedCategory = searchParams.get("category") || "All Categories";
  const selectedMaterial = searchParams.get("material") || "All Materials";
  const searchQuery = searchParams.get("q") || "";
  const sortBy = searchParams.get("sort") || "featured";

  function updateParam(key, value, defaultVal) {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultVal) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  }

  function resetAllFilters() {
    setSearchParams({}, { replace: true });
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = activeProducts.filter((item) => {
      if (selectedCategory !== "All Categories" && item.category !== selectedCategory) {
        return false;
      }
      if (!matchesMaterialFilter(item, selectedMaterial)) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.category} ${item.subcategory || ""} ${item.material || ""} ${item.finish || ""} ${item.description} ${item.sourceBrand || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "category") {
      sorted.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name));
    }
    return sorted;
  }, [selectedCategory, selectedMaterial, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== "All Categories" ||
    selectedMaterial !== "All Materials" ||
    Boolean(searchQuery.trim());

  return (
    <>
      <SeoHead
        title="Digital Furniture Catalogue"
        description="Browse Aavora Global's digital furniture showroom across Hospitality & Bar, Living, Dining, Bedroom, Office, Designer Furniture, Home Décor, and Serveware."
        path="/catalogue"
      />

      {/* Editorial Banner */}
      <section className="catalogue-banner">
        <div className="catalogue-banner-inner">
          <p className="eyebrow hero-eyebrow">Digital Furniture Showroom</p>
          <h1>Curated Furniture Catalogue</h1>
          <p>
            Browse source-verified residential, hospitality, commercial, and decorative
            collections curated from Indian furniture suppliers. Request a tailored
            quotation for any individual piece or multi-item project brief.
          </p>
          <div className="catalogue-banner-actions">
            <Link className="button button-light" to="/contact">
              Discuss Custom Requirements <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Filter & Search Toolbar */}
      <section className="catalogue-workspace section-pad-compact">
        <div className="catalogue-toolbar">
          <div className="toolbar-top">
            <div className="search-wrap">
              <Search size={16} className="search-icon" aria-hidden="true" />
              <label htmlFor="catalogue-search" className="sr-only">
                Search products, materials, or categories
              </label>
              <input
                id="catalogue-search"
                type="search"
                value={searchQuery}
                onChange={(e) => updateParam("q", e.target.value, "")}
                placeholder="Search by product name, material, finish, or style…"
              />
            </div>

            <div className="toolbar-controls">
              <div className="control-group">
                <SlidersHorizontal size={14} aria-hidden="true" />
                <label htmlFor="material-filter" className="sr-only">
                  Filter by material
                </label>
                <select
                  id="material-filter"
                  value={selectedMaterial}
                  onChange={(e) => updateParam("material", e.target.value, "All Materials")}
                >
                  {MATERIAL_FILTERS.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="control-group">
                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => updateParam("sort", e.target.value, "featured")}
                >
                  <option value="featured">Sort: Featured Curated</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                  <option value="name-desc">Sort: Name (Z–A)</option>
                  <option value="category">Sort: Category</option>
                </select>
              </div>
            </div>
          </div>

          <div className="category-pills" role="tablist" aria-label="Catalogue categories">
            <button
              type="button"
              className={`cat-pill${selectedCategory === "All Categories" ? " is-active" : ""}`}
              onClick={() => updateParam("category", "All Categories", "All Categories")}
            >
              All Categories ({activeProducts.length})
            </button>
            {CATALOGUE_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                className={`cat-pill${selectedCategory === cat.name ? " is-active" : ""}`}
                onClick={() => updateParam("category", cat.name, "All Categories")}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="toolbar-status-row">
            <p className="product-count" aria-live="polite">
              Showing <strong>{filteredProducts.length}</strong> of{" "}
              <strong>{activeProducts.length}</strong> curated pieces
            </p>
            {hasActiveFilters && (
              <button type="button" className="clear-filters-btn" onClick={resetAllFilters}>
                <X size={13} aria-hidden="true" /> Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquire={setQuoteProduct}
              />
            ))}
          </div>
        ) : (
          <div className="empty-catalogue-state">
            <h2>No matching furniture pieces found</h2>
            <p>
              Try broadening your search terms or clearing active category and material filters.
              If you have a specific design or custom drawing, share it directly with our sourcing team.
            </p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <button type="button" className="button button-dark" onClick={resetAllFilters}>
                Show All Products
              </button>
              <Link className="button button-forest-outline" to="/contact">
                Submit Custom Brief
              </Link>
            </div>
          </div>
        )}
      </section>

      <QuoteModal product={quoteProduct} onClose={() => setQuoteProduct(null)} />
    </>
  );
}
