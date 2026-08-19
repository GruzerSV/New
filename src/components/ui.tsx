import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Diamond, Icon } from "./icons";

/* ---------------- SEO ---------------- */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}

/* ---------------- in-view hook ---------------- */
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ---------------- reveal ---------------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const T = Tag as React.ElementType;
  return (
    <T
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </T>
  );
}

/* ---------------- count-up stat ---------------- */
export function Stat({
  end,
  prefix = "",
  suffix = "",
  label,
  sub,
  dark = false,
  format = true,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub?: string;
  dark?: boolean;
  format?: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVal(end);
      return;
    }
    const dur = 1300;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(end * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);
  const shown = format ? Math.round(val).toLocaleString("ru-RU") : Math.round(val).toString();
  return (
    <div
      ref={ref}
      className={`card-lift rounded-[4px] p-6 md:p-7 border ${
        dark ? "border-moss/70 bg-white/[0.04] text-white" : "border-moss bg-white text-ink"
      }`}
    >
      <div className="font-display font-bold text-3xl md:text-4xl tnum tracking-tight">
        {prefix}
        {shown}
        <span className="text-moss">{suffix}</span>
      </div>
      <div className={`mt-2 font-semibold text-sm md:text-base ${dark ? "text-white/90" : "text-ink"}`}>{label}</div>
      {sub && <div className={`mt-1 text-xs md:text-sm ${dark ? "text-white/55" : "text-ink/55"}`}>{sub}</div>}
    </div>
  );
}

/* ---------------- marquee ---------------- */
export function Marquee({
  items,
  dark = true,
  duration = 36,
  className = "",
}: {
  items: string[];
  dark?: boolean;
  duration?: number;
  className?: string;
}) {
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display font-medium uppercase tracking-[0.14em] text-sm md:text-base px-6 md:px-8 whitespace-nowrap">
            {it}
          </span>
          <Diamond size={9} className="shrink-0 text-moss" />
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={`marquee py-4 md:py-5 border-y ${
        dark ? "bg-ink text-olive border-ink" : "bg-olive text-ink border-olive"
      } ${className}`}
    >
      <div className="marquee-track" style={{ ["--marquee-dur" as string]: `${duration}s` }}>
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

/* ---------------- accordion ---------------- */
export function AccItem({
  q,
  a,
  open,
  onToggle,
  index,
}: {
  q: string;
  a: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  index?: number;
}) {
  return (
    <div
      className={`rounded-[4px] border transition-colors duration-300 ${
        open ? "bg-olive border-olive" : "bg-white border-ink/12 hover:border-moss/60"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 text-left px-5 md:px-7 py-5 cursor-pointer"
        aria-expanded={open}
      >
        {typeof index === "number" && (
          <span className={`font-mono text-xs shrink-0 ${open ? "text-ink/55" : "text-moss"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <span className="display-3 flex-1 text-[0.98rem] md:text-[1.05rem] text-ink">{q}</span>
        <span className={`shrink-0 ${open ? "text-ink" : "text-moss"} acc-arrow ${open ? "open" : ""}`}>
          <Icon name="arrow-down" size={20} />
        </span>
      </button>
      <div className={`acc-body ${open ? "open" : ""}`}>
        <div>
          <div className="px-5 md:px-7 pb-6 pt-1 text-[0.98rem] leading-relaxed text-ink/80 max-w-3xl">{a}</div>
        </div>
      </div>
    </div>
  );
}

export function AccordionGroup({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <AccItem key={i} q={it.q} a={it.a} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}

/* ---------------- modal ---------------- */
export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/85" onClick={onClose} />
      <div className="relative bg-white rounded-[6px] w-full max-w-4xl max-h-[86vh] overflow-auto menu-item-in">
        <div className="sticky top-0 bg-ink text-white px-6 md:px-8 py-5 flex items-center justify-between gap-4 z-10">
          <h3 className="display-3 text-white">{title}</h3>
          <button
            onClick={onClose}
            className="text-olive hover:text-white transition-colors duration-300 cursor-pointer"
            aria-label="Закрыть"
          >
            <Icon name="cross" size={24} />
          </button>
        </div>
        <div className="p-6 md:p-8">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- section heading ---------------- */
export function SectionHead({
  code,
  title,
  sub,
  dark = false,
  className = "",
}: {
  code: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p className={`eyebrow ${dark ? "eyebrow-olive" : ""}`}>{code}</p>
      <h2 className={`display-2 mt-4 ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {sub && <p className={`lead mt-4 ${dark ? "text-white/70" : "text-ink/65"}`}>{sub}</p>}
    </Reveal>
  );
}

/* ---------------- breadcrumbs ---------------- */
export function Breadcrumbs({ items, dark = false }: { items: { label: string; to?: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Хлебные крошки" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
      <Link to="/" className={`transition-colors duration-300 ${dark ? "text-white/50 hover:text-olive" : "text-ink/45 hover:text-moss"}`}>
        Главная
      </Link>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <span className={dark ? "text-white/30" : "text-ink/30"}>/</span>
          {it.to ? (
            <Link to={it.to} className={`transition-colors duration-300 ${dark ? "text-white/50 hover:text-olive" : "text-ink/45 hover:text-moss"}`}>
              {it.label}
            </Link>
          ) : (
            <span className={dark ? "text-olive" : "text-moss"}>{it.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

/* ---------------- CTA link: scrolls to form or goes to /kontakty ---------------- */
export function CtaLink({
  children = "Записаться на диагностику",
  className = "btn-cta",
  to = "/kontakty",
}: {
  children?: React.ReactNode;
  className?: string;
  to?: string;
}) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onClick = (e: React.MouseEvent) => {
    const form = document.getElementById("lead-form");
    if (form) {
      e.preventDefault();
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      e.preventDefault();
      navigate(to);
    }
  };
  return (
    <Link to={pathname === to ? "#" : to} onClick={onClick} className={className}>
      {children}
      <Icon name="arrow-right" size={20} />
    </Link>
  );
}

/* ---------------- logo ---------------- */
export function Logo({ dark = false, size = 46 }: { dark?: boolean; size?: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="flex items-center gap-3 select-none">
      {failed ? (
        <span
          className="inline-flex items-center justify-center rounded-[6px] bg-ink border border-moss shrink-0"
          style={{ width: size, height: size }}
        >
          <span className="font-display font-bold text-olive" style={{ fontSize: size * 0.52 }}>
            G
          </span>
        </span>
      ) : (
        <img
          src="https://gruzer.by/wp-content/uploads/2025/06/G.png"
          alt="Логотип Gruzer & Ko"
          style={{ height: size, width: "auto" }}
          onError={() => setFailed(true)}
        />
      )}
      <span className="leading-none">
        <span className={`block font-display font-bold tracking-tight text-[15px] md:text-base ${dark ? "text-white" : "text-ink"}`}>
          Gruzer&nbsp;&amp;&nbsp;Ko
        </span>
        <span className={`block font-mono text-[9px] md:text-[10px] uppercase tracking-[0.24em] mt-1.5 ${dark ? "text-olive/80" : "text-moss"}`}>
          маркетинговый инжиниринг
        </span>
      </span>
    </span>
  );
}

/* ---------------- founder photo with fallback ---------------- */
export function FounderPhoto({ size = 260, className = "" }: { size?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`rounded-full overflow-hidden border-4 border-olive bg-pine flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {failed ? (
        <span className="font-display font-bold text-olive" style={{ fontSize: size * 0.3 }}>
          СГ
        </span>
      ) : (
        <img
          src="https://gruzer.by/wp-content/uploads/2026/08/LinkedIn.jpg"
          alt="Сергей Грузер — основатель Gruzer & Ko"
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
