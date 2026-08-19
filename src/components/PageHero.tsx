import React from "react";
import { Breadcrumbs, Reveal } from "./ui";

/** Тёмный входной блок внутренних страниц */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  sub,
  children,
  meta,
}: {
  crumbs: { label: string; to?: string }[];
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  children?: React.ReactNode;
  meta?: React.ReactNode;
}) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <section className="relative bg-ink noise grid-dark overflow-hidden">
      <div className="ghost-num ghost-num-dark text-[26vw] md:text-[17rem] -right-6 -top-8 select-none">{crumbs[crumbs.length - 1]?.label?.slice(0, 2) ?? "GK"}</div>
      <div className="wrap relative z-10 pt-10 md:pt-14 pb-14 md:pb-20">
        <Reveal>
          <Breadcrumbs items={crumbs} dark />
        </Reveal>
        <div className="mt-8 max-w-4xl">
          <p className="eyebrow eyebrow-olive">{eyebrow}</p>
          <h1 className="display-1 text-white mt-5">
            {lines.map((l, i) => (
              <span className="lm" key={i}>
                <span style={{ animationDelay: `${i * 110}ms` }}>{l}</span>
              </span>
            ))}
          </h1>
          {sub && (
            <Reveal delay={200}>
              <p className="lead text-white/75 mt-6 max-w-2xl">{sub}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>
            </Reveal>
          )}
        </div>
        {meta && (
          <Reveal delay={380}>
            <div className="mt-12">{meta}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
