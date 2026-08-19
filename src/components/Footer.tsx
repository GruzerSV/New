import React from "react";
import { Link } from "react-router-dom";
import { Icon, IconName } from "./icons";
import { Logo } from "./ui";
import { NAV } from "./Header";

const SOCIALS: { name: string; icon: IconName; href: string }[] = [
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/gruzerko" },
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/gruzer-ko" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white noise grid-dark">
      <div className="wrap relative z-10 pt-14 md:pt-20 pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.8fr]">
          <div>
            <Link to="/" className="inline-block hover:opacity-85 transition-opacity duration-300">
              <Logo dark size={40} />
            </Link>
            <p className="mt-5 text-white/65 text-sm leading-relaxed max-w-xs">
              Маркетинговый инжиниринг. Аренда готового отдела маркетинга с правом выкупа.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-11 h-11 rounded-[4px] border border-white/20 flex items-center justify-center text-olive hover:bg-moss hover:border-moss hover:text-white transition-all duration-300"
                >
                  <Icon name={s.icon} size={20} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Меню в футере">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.24em] text-olive mb-5">Страницы</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-sm text-white/70 hover:text-olive transition-colors duration-300">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.24em] text-olive mb-5">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:+375445156922" className="flex items-center gap-3 text-white/75 hover:text-olive transition-colors duration-300">
                  <Icon name="phone" size={18} className="text-moss shrink-0" />
                  +375 (44) 515-69-22
                </a>
              </li>
              <li>
                <a href="mailto:contact@gruzer.by" className="flex items-center gap-3 text-white/75 hover:text-olive transition-colors duration-300">
                  <Icon name="mail" size={18} className="text-moss shrink-0" />
                  contact@gruzer.by
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/75">
                <Icon name="pin" size={18} className="text-moss shrink-0 mt-0.5" />
                г. Минск, ул. Октябрьская, 16, оф. 42
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.24em] text-olive mb-5">Коротко</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="flex items-center gap-2.5">
                <Icon name="check" size={16} className="text-moss shrink-0" /> Фикс 10 000 BYN/мес
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="check" size={16} className="text-moss shrink-0" /> Система за 90 дней
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="check" size={16} className="text-moss shrink-0" /> Выкуп за 12 месяцев
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="check" size={16} className="text-moss shrink-0" /> Не более 5 клиентов
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[11px] tracking-[0.12em] text-white/45">
            © 2026 Gruzer &amp; Ko · Маркетинговый инжиниринг · Минск
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-olive/80 hover:text-olive transition-colors duration-300 flex items-center gap-2 cursor-pointer"
          >
            Наверх <span className="rotate-180 inline-flex"><Icon name="arrow-down" size={14} /></span>
          </button>
        </div>
      </div>
    </footer>
  );
}
