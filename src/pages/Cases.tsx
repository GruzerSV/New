import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/icons";
import { Reveal, SectionHead, usePageMeta } from "../components/ui";
import { cases } from "../data/cases";

export default function Cases() {
  usePageMeta(
    "Кейсы Gruzer & Ko: проекты в формате диагноз-система-результат",
    "Три кейса Сергея Грузера до создания модели Gruzer & Ko: VodaTeplo.by, BPM-Cloud и IT Spring 2013 — в формате «Диагноз – Система – Результат»."
  );

  return (
    <>
      <section className="relative bg-ink noise grid-dark overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[30vw] md:text-[20rem] -right-8 -bottom-20">K</div>
        <div className="wrap relative z-10 pt-10 md:pt-16 pb-16 md:pb-24">
          <Reveal>
            <p className="eyebrow eyebrow-olive">Кейсы · проекты прошлой модели</p>
          </Reveal>
          <h1 className="display-1 text-white mt-6">
            <span className="lm"><span style={{ animationDelay: "60ms" }}>Проекты, которые</span></span>
            <span className="lm"><span style={{ animationDelay: "180ms" }}>мы <span className="text-olive">построили</span></span></span>
          </h1>
          <Reveal delay={240}>
            <p className="lead text-white/70 mt-6 max-w-2xl">
              До создания модели Gruzer&amp;Ko Сергей Грузер вёл проекты лично. Здесь показаны три из них в формате
              «Диагноз – Система – Результат».
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="wrap relative z-10">
          <SectionHead
            code="Архив / 3 проекта"
            title={<>Каждый проект — в одном формате: <span className="text-moss">диагноз, система, результат</span></>}
            sub="Именно из этой методологии вырос продукт Gruzer & Ko: сначала честный диагноз, потом собранная система, потом измеримый результат."
          />
          <div className="grid lg:grid-cols-3 gap-6 mt-12 items-start">
            {cases.map((c, i) => (
              <Reveal key={c.slug} delay={i * 120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 flex flex-col hover:border-moss">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss">{c.sector}</p>
                    <h2 className="display-3 mt-2 text-xl md:text-2xl">{c.name}</h2>
                    <p className="text-sm text-ink/55 mt-1">{c.subtitle}</p>
                  </div>
                  <span className="font-display font-bold text-olive/70 text-3xl tnum shrink-0">0{i + 1}</span>
                </div>
                <dl className="mt-6 space-y-4 flex-1">
                  {([
                    ["Диагноз", c.summary.diagnosis],
                    ["Система", c.summary.system],
                    ["Результат", c.summary.result],
                  ] as const).map(([t, v]) => (
                    <div key={t}>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45 flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${t === "Результат" ? "bg-moss" : "bg-olive"}`} />
                        {t}
                      </dt>
                      <dd className="mt-1.5 text-[13.5px] leading-relaxed text-ink/70">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">{c.period}</p>
                <Link to={`/keysy/${c.slug}`} className="mt-5 inline-flex items-center gap-2.5 font-semibold text-moss group text-sm">
                  <span className="border-b-2 border-transparent group-hover:border-moss transition-colors duration-300">Подробнее о кейсе</span>
                  <span className="group-hover:translate-x-1.5 transition-transform duration-300"><Icon name="arrow-right" size={18} /></span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 rounded-[6px] bg-mist border border-olive p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center shrink-0"><Icon name="doc" size={24} /></span>
            <p className="text-[0.95rem] leading-relaxed text-ink/70 flex-1">
              Эти проекты сделаны в «доарендной» модели — когда Сергей вёл их лично, один. Сегодня та же методология встроена в
              отдел: <strong className="text-ink">диагностика, сборка, работа, автоматизация и передача</strong> — но уже командой
              из 5-10 специалистов, поэтому такие проекты занимают меньше времени.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
