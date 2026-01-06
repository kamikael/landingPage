import React, { Suspense, lazy } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import Loader from "./components/loader";
import Hero from "./components/Hero";
import Wyus from "./components/wyUs";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Faq from "./components/faq";
import Reservation from "./components/reservation";

// Import du CartProvider
import { CartProvider } from "./context/CartContext";

const Services = lazy(() => import("./components/service"));
const Ambasadeur = lazy(() => import("./components/ambassadeur"));
const NotFound = lazy(() => import("./components/NotFound"));

// ✅ Page principale (accueil)
const HomePage: React.FC = () => (
  <>
    <Hero />
    <Services />
    <Pricing />
    <Wyus />
    <Ambasadeur />
    <Faq />
    <Contact />
  </>
);

// ✅ Gestion des routes et affichage conditionnel
const AppContent: React.FC = () => {
  const location = useLocation();

  // Pages sans Navbar/Footer
  const hideLayout = ["/reservation", "/reservationPlan"];
  const shouldHideLayout = hideLayout.includes(location.pathname);

  return (
    <>
      {!shouldHideLayout && <Navbar />}

      <Suspense fallback={<Loader />}>
        <Routes>
          {/* Page principale */}
          <Route path="/" element={<HomePage />} />

          {/* Autres pages */}
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/reservationPlan" element={<Ambasadeur />} />

          {/* Page 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {!shouldHideLayout && <Footer />}
    </>
  );
};

// ✅ App globale avec Provider
const App: React.FC = () => (
  <CartProvider>
    <Router>
      <AppContent />
    </Router>
  </CartProvider>
);

export default App;
