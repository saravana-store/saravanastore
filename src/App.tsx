import { useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import HomePage from "./pages/Home/HomePage";
import CategoryPage from "./pages/Categories/CategoryPage";
import CategoriesPage from "./pages/Categories/CategoriesPage";
import ProductsPage from "./components/products/ProductsPage";
import ProductDetailsPage from "./pages/Products/ProductDetailsPage";
import ContactPage from "./pages/Contact/ContactPage";
import OffersPage from "./pages/Offers/OffersPage";
import AboutPage from "./pages/About/AboutPage";
import MobileDisplayRepairPage from "./pages/Services/MobileDisplayRepairPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route
            path="/category/:categorySlug/*"
            element={<CategoryPage />}
          />
          <Route path="/product/:slug" element={<ProductDetailsPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/mobile-display-repair"
            element={<MobileDisplayRepairPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
