import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Icon } from "./icons";
import { CtaLink, Logo } from "./ui";

export const NAV = [
  { label: "Главная", to: "/" },
  { label: "Продукт", to: "/produkt" },
  { label: "Экспресс-аудит", to: "/audit" },
  { label: "Кейсы", to: "/keysy" },
  { label: "FAQ", to: "/faq" },
  { label: "Блог", to: "/blog" },
  { label: "О компании", to: "/o-kompanii" },
  { label: "Контакты", to: "/kontakty" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-[70] bg-white transition-shadow duration-300 border-b ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(15,27,7,0.35)] border-ink/10" : "border-ink/8"
        }`}
      >
        {/* полоса прогресса чтения */}
        <div className="absolute top-0 left-0 h-[3px] bg-moss z-20 transition-[width] duration-150" style={{ width: `${progress}%` }} />
        <div className="wrap flex items-center justify-between gap-4 py-3 md:py-3.5">
          <Link to="/" aria-label="Gruzer & Ko — на главную" className="shrink-0 hover:opacity-85 transition-opacity duration-300">
            <Logo size={46} />
          </Link>

          <nav className="hidden xl:flex items-center gap-5 2xl:gap-7" aria-label="Основное меню">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `text-[13.5px] font-medium tracking-tight transition-colors duration-300 py-2 border-b-2 ${
                    isActive
                      ? "text-moss border-moss"
                      : "text-ink/75 border-transparent hover:text-moss hover:border-olive"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <CtaLink className="btn-cta !px-5 !py-3 !text-sm" />
            </div>
            <button
              className="xl:hidden flex flex-col justify-center items-center w-11 h-11 rounded-[4px] border border-ink/15 cursor-pointer hover:border-moss transition-colors duration-300"
              onClick={() => setMenuOpen(true)}
              aria-label="Открыть меню"
            >
              <span className="block w-5 h-[2px] bg-ink mb-[5px]" />
              <span className="block w-5 h-[2px] bg-ink mb-[5px]" />
              <span className="block w-3.5 h-[2px] bg-moss self-center translate-x-[3px]" />
            </button>
          </div>
        </div>
      </header>

      {/* мобильное меню */}
      {menuOpen && (
        <div className="fixed inset-0 z-[80] bg-ink noise grid-dark overflow-auto">
          <div className="wrap flex items-center justify-between py-4 relative z-10">
            <Link to="/" aria-label="На главную">
              <Logo dark size={42} />
            </Link>
            <button
              className="w-11 h-11 rounded-[4px] border border-olive/40 text-olive flex items-center justify-center cursor-pointer hover:bg-moss hover:text-white transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
              aria-label="Закрыть меню"
            >
              <Icon name="cross" size={22} />
            </button>
          </div>
          <nav className="wrap relative z-10 pt-6 pb-16" aria-label="Мобильное меню">
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <li key={n.to} className="menu-item-in" style={{ animationDelay: `${i * 55}ms` }}>
                  <NavLink
                    to={n.to}
                    end={n.to === "/"}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 py-3 border-b border-white/10 group ${
                        isActive ? "text-olive" : "text-white"
                      }`
                    }
                  >
                    <span className="font-mono text-[11px] text-moss">0{i + 1}</span>
                    <span className="font-display font-semibold text-2xl md:text-3xl group-hover:text-olive transition-colors duration-300">
                      {n.label}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="menu-item-in mt-10" style={{ animationDelay: "480ms" }}>
              <CtaLink className="btn-cta w-full" />
              <div className="mt-8 space-y-2 font-mono text-sm text-white/60">
                <a href="tel:+375445156922" className="flex items-center gap-3 hover:text-olive transition-colors duration-300">
                  <Icon name="phone" size={16} className="text-moss" /> +375 (44) 515-69-22
                </a>
                <a href="mailto:contact@gruzer.by" className="flex items-center gap-3 hover:text-olive transition-colors duration-300">
                  <Icon name="mail" size={16} className="text-moss" /> contact@gruzer.by
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
