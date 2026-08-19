import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/icons";
import { Reveal, SectionHead, usePageMeta } from "../components/ui";
import { cases } from "../data/cases";

export default function Cases() {
  usePageMeta(
    "Кейсы Gruzer & Ko: проекты в формате диагноз-система-результат",
    "Три кейса Gruzer & Ko: VodaTeplo.by, BPM-Cloud и IT Spring 2013. Формат один: честный диагноз, собранная система, измеримый результат."
  );

  return (
    <>
      <section className="relative bg-ink noise grid-dark overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[30vw] md:text-[20rem] -right-8 -bottom-20">K</div>
        <div className="wrap relative z-10 pt-10 md:pt-16 pb-16 md:pb-24">
          <Reveal>
            <p className="eyebrow eyebrow-olive">Кейсы · архив прошлой модели</p>
          </Reveal>
          <h1 className="display-1 text-white mt-6">
            <span className="lm"><span style={{ animationDelay: "60ms" }}>Диагноз → Система →</span></span>
            <span className="lm"><span style={{ animationDelay: "180ms" }}><span className="text-olive">Результат</span></span></span>
          </h1>
          <Reveal delay={240}>
            <p className="lead text-white/70 mt-6 max-w-2xl">
              Три проекта из прошлой модели работы — до того, как Gruzer &amp; Ko перешёл на формат «отдел в аренду с правом выкупа».
              Формат кейсов с тех пор не изменился: сначала честный диагноз, потом собранная система, потом измеримый результат.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="wrap relative z-10">
          <SectionHead code="Архив / 3 проекта" title={<>Каждый кейс отвечает на один вопрос: <span className="text-moss">где система теряла деньги</span></>} sub="Без «кейсов ради кейсов»: в каждом проекте видна методология, на которой сегодня строится продукт Gruzer & Ko." />
          <div className="grid lg:grid-cols-3 gap-6 mt-12">
            {cases.map((c, i) => (
              <Reveal key={c.slug} delay={i * 120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 flex flex-col hover:border-moss">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-moss">{c.sector}</p>
                    <h3 className="display-3 mt-2 text-xl md:text-2xl">{c.name}</h3>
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
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink/70">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link to={`/keysy/${c.slug}`} className="mt-7 inline-flex items-center gap-2.5 font-semibold text-moss group text-sm">
                  <span className="border-b-2 border-transparent group-hover:border-moss transition-colors duration-300">Подробнее о кейсе</span>
                  <span className="group-hover:translate-x-1.5 transition-transform duration-300"><Icon name="arrow-right" size={18} /></span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 rounded-[6px] bg-mist border border-olive p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center shrink-0"><Icon name="doc" size={24} /></span>
            <p className="text-[0.95rem] leading-relaxed text-ink/70 flex-1">
              Эти проекты сделаны в «доарендной» модели — когда работа велась проектами, а не системой с выкупом.
              Методология та же: <strong className="text-ink">диагноз до старта, система в процессе, измеримый результат в конце</strong>.
              Сегодня она встроена в продукт целиком.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
