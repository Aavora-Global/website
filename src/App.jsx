import { Link, Route, Routes } from "react-router-dom";
import { DivisionProvider } from "./context/DivisionContext";
import DivisionEntryModal from "./components/DivisionEntryModal";
import Layout from "./components/Layout";
import SeoHead from "./components/SeoHead";
import AboutPage from "./pages/AboutPage";
import CataloguePage from "./pages/CataloguePage";
import CollectionsPage from "./pages/CollectionsPage";
import ContactPage from "./pages/ContactPage";
import CustomSourcingPage from "./pages/CustomSourcingPage";
import DesignersPage from "./pages/DesignersPage";
import EssentialsPage from "./pages/EssentialsPage";
import ExportCategoryLandingPage from "./pages/ExportCategoryLandingPage";
import GuidesPage from "./pages/GuidesPage";
import HomePage from "./pages/HomePage";
import IndustriesPage from "./pages/IndustriesPage";
import LuxuryBrassPage from "./pages/LuxuryBrassPage";
import MarketsPage from "./pages/MarketsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProjectSourcingPage from "./pages/ProjectSourcingPage";
import RequestQuotePage from "./pages/RequestQuotePage";
import SaudiTablesPage from "./pages/SaudiTablesPage";
import SourcingSolutionsPage from "./pages/SourcingSolutionsPage";
import {
  BoneInlayPage,
  DesignerFurniturePage,
  MotherOfPearlPage,
  StatementPiecesPage,
} from "./pages/StrategicCollectionPages";

function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Aavora Global"
        description="The requested page could not be found on Aavora Global."
        path="/"
      />
      <section className="section-pad empty-catalogue-state" aria-labelledby="not-found-title">
        <p className="eyebrow">404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p>
          The page you are looking for is not available. Choose Aavora Luxury or
          Aavora Essentials to continue browsing.
        </p>
        <div className="inline-actions" style={{ justifyContent: "center" }}>
          <Link className="button button-forest" to="/luxury/brass">
            Explore Aavora Luxury
          </Link>
          <Link className="button button-dark" to="/essentials">
            Explore Aavora Essentials
          </Link>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <DivisionProvider>
      <DivisionEntryModal />
      <Layout>
        <Routes>
          {/* Division 1: Aavora Luxury */}
          <Route path="/" element={<HomePage />} />
          <Route path="/luxury" element={<HomePage />} />
          <Route path="/luxury/brass" element={<LuxuryBrassPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/bone-inlay" element={<BoneInlayPage />} />
          <Route path="/collections/mother-of-pearl" element={<MotherOfPearlPage />} />
          <Route path="/collections/statement-pieces" element={<StatementPiecesPage />} />
          <Route path="/collections/designer-furniture" element={<DesignerFurniturePage />} />
          <Route path="/saudi-tables" element={<SaudiTablesPage />} />
          <Route path="/for-designers" element={<DesignersPage />} />
          <Route path="/designers" element={<DesignersPage />} />
          <Route path="/custom-sourcing" element={<CustomSourcingPage />} />
          <Route path="/project-sourcing" element={<ProjectSourcingPage />} />
          <Route path="/request-a-quote" element={<RequestQuotePage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/catalogue/:slug" element={<ProductDetailPage />} />
          <Route path="/sourcing-solutions" element={<SourcingSolutionsPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Division 2: Aavora Essentials (Agricultural Exports: Vegetables & Spices) */}
          <Route path="/essentials" element={<EssentialsPage section="all" />} />
          <Route path="/essentials/fresh-vegetables" element={<EssentialsPage section="fresh-vegetables" />} />
          <Route path="/essentials/whole-spices" element={<EssentialsPage section="whole-spices" />} />
          <Route path="/essentials/ground-spices" element={<EssentialsPage section="ground-spices" />} />
          <Route path="/essentials/pulses-rice-oilseeds" element={<EssentialsPage section="pulses-rice-oilseeds" />} />
          <Route path="/essentials/bulk-orders" element={<EssentialsPage section="bulk-orders" />} />
          <Route path="/essentials/request-quotation" element={<EssentialsPage section="request-quotation" />} />

          {/* SEO Export Landing Hubs, Guides & International Markets */}
          <Route path="/furniture-export" element={<ExportCategoryLandingPage routePath="/furniture-export" />} />
          <Route path="/brass-export" element={<ExportCategoryLandingPage routePath="/brass-export" />} />
          <Route path="/spices-export" element={<ExportCategoryLandingPage routePath="/spices-export" />} />
          <Route path="/fresh-vegetables-export" element={<ExportCategoryLandingPage routePath="/fresh-vegetables-export" />} />
          <Route path="/agricultural-products-export" element={<ExportCategoryLandingPage routePath="/agricultural-products-export" />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<GuidesPage />} />
          <Route path="/markets" element={<MarketsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </DivisionProvider>
  );
}
