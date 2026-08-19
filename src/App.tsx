import React, { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import About from "./pages/About";
import Audit from "./pages/Audit";
import Blog from "./pages/Blog";
import Cases from "./pages/Cases";
import CasePage from "./pages/CasePage";
import Contacts from "./pages/Contacts";
import FaqPage from "./pages/FaqPage";
import Home from "./pages/Home";
import Product from "./pages/Product";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produkt" element={<Product />} />
            <Route path="/audit" element={<Audit />} />
            <Route path="/keysy" element={<Cases />} />
            <Route path="/keysy/:slug" element={<CasePage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/o-kompanii" element={<About />} />
            <Route path="/kontakty" element={<Contacts />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
