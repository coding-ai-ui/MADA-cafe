import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Header, Footer, QuickView, CartDrawer, Toast } from "./components";
import {
  HomePage,
  ShopPage,
  ProductPage,
  FavoritesPage,
  OffersPage,
  CartPage,
  CheckoutPage,
  AboutPage,
  ContactPage,
  NotFound,
} from "./pages";
import { useStore } from "./store";
export default function App() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const { t, lang } = useStore();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const names: Record<string, string> = {
      "/": t("Café & Chocolate", "قهوة وشوكولاتة"),
      "/shop": t("The Menu", "القائمة"),
      "/chocolate": t("The Chocolate Collection", "تشكيلة الشوكولاتة"),
      "/favorites": t("Your Favourites", "مفضلتك"),
      "/offers": t("Little Perks", "عروضنا"),
      "/cart": t("Your Bag", "حقيبتك"),
      "/checkout": t("Demo Checkout", "إتمام الطلب التجريبي"),
      "/about": t("Our Story", "حكايتنا"),
      "/contact": t("Say Hello", "تواصل معنا"),
    };
    document.title =
      "MADA — " +
      (names[location.pathname] || t("A Little Moment", "لحظة جميلة"));
  }, [location.pathname, lang]);
  return (
    <>
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
        className="skip-link"
      >
        {t("Skip to content", "انتقل إلى المحتوى")}
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.16 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/chocolate" element={<ShopPage chocolate />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <QuickView />
      <CartDrawer />
      <Toast />
    </>
  );
}
