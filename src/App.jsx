import { Link, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import SeoHead from "./components/SeoHead";
import AboutPage from "./pages/AboutPage";
import CataloguePage from "./pages/CataloguePage";
import CollectionsPage from "./pages/CollectionsPage";
import ContactPage from "./pages/ContactPage";
import CustomSourcingPage from "./pages/CustomSourcingPage";
import DesignersPage from "./pages/DesignersPage";
import HomePage from "./pages/HomePage";
import IndustriesPage from "./pages/IndustriesPage";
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
          The page you are looking for is not available. Explore our furniture
          collections or return to the homepage.
        </p>
        <div className="inline-actions" style={{ justifyContent: "center" }}>
          <Link className="button button-forest" to="/collections">
            Explore Collections
          </Link>
          <Link className="button button-dark" to="/">
            Return Home
          </Link>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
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
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
