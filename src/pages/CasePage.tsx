import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Diamond, Icon } from "../components/icons";
import LeadForm from "../components/LeadForm";
import { Breadcrumbs, CtaLink, Reveal, SectionHead, usePageMeta } from "../components/ui";
import { cases } from "../data/cases";

export default function CasePage() {
  const { slug } = useParams();
  const data = cases.find((c) => c.slug === slug);

  usePageMeta(
    data ? `Кейс ${data.name}: диагноз, система, результат | Gruzer & Ko` : "Кейсы | Gruzer & Ko",
    data ? `${data.subtitle}. ${data.summary.result}` : "Кейсы Gruzer & Ko в формате диагноз — система — результат."
  );

  if (!data) return <Navigate to="/keysy" replace />;
  const idx = cases.indexOf(data);

  return (
    <>
      {/* вход */}
      <section className="relative bg-ink noise grid-dark overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[34vw] md:text-[22rem] -right-10 -bottom-24">{String(idx + 1).padStart(2, "0")}</div>
        <div className="wrap relative z-10 pt-10 md:pt-14 pb-14 md:pb-20">
          <Reveal>
            <Breadcrumbs items={[{ label: "Кейсы", to: "/keysy" }, { label: data.name }]} dark />
          </Reveal>
          <p className="eyebrow eyebrow-olive mt-8">Кейс из прошлой модели работы. До Gruzer&amp;Ko. Сергей Грузер вёл проект лично.</p>
          <h1 className="display-1 text-white mt-5">
            <span className="lm"><span style={{ animationDelay: "60ms" }}>{data.name}</span></span>
          </h1>
          <Reveal delay={160}>
            <p className="display-3 text-olive mt-4 md:text-xl">{data.subtitle}</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-6 flex flex-wrap gap-3">
              {[data.sector, data.period].map((m) => (
                <span key={m} className="font-mono text-[11px] uppercase tracking-[0.16em] text-olive border border-olive/40 rounded-[3px] px-3 py-1.5">
                  {m}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* диагноз */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <Reveal className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14">
            <div className="lg:sticky lg:top-32 self-start">
              <p className="eyebrow">01 / Диагноз</p>
              <h2 className="display-2 mt-4">С чем пришли</h2>
              <p className="lead text-ink/65 mt-4 max-w-md">{data.diagnosis.lead}</p>
            </div>
            <div className="rounded-[6px] border border-olive bg-mist/70 p-7 md:p-9">
              <ul className="space-y-5">
                {data.diagnosis.points.map((p, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="shrink-0 mt-0.5 w-7 h-7 rounded-[4px] bg-olive text-ink flex items-center justify-center font-mono text-[11px] font-bold tnum">
                      {i + 1}
                    </span>
                    <p className="text-[0.97rem] leading-relaxed text-ink/80 pt-1">{p}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* система */}
          <Reveal className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14 mt-16">
            <div className="lg:sticky lg:top-32 self-start">
              <p className="eyebrow">02 / Система</p>
              <h2 className="display-2 mt-4">Что построили</h2>
              <p className="lead text-ink/65 mt-4 max-w-md">{data.system.lead}</p>
            </div>
            <div className="space-y-4">
              {data.system.groups.map((g, gi) => (
                <div key={g.t} className="card-lift rounded-[6px] border border-ink/12 bg-white p-6 md:p-7 hover:border-moss">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center font-mono text-xs font-bold tnum shrink-0">
                      {String.fromCharCode(65 + gi)}
                    </span>
                    <h3 className="display-3 text-[1rem]">{g.t}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{g.d}</p>
                  {g.points && (
                    <ul className="mt-3.5 space-y-2">
                      {g.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink/60">
                          <span className="text-moss mt-[7px] shrink-0"><Diamond size={5} /></span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          {/* результат */}
          <Reveal className="relative rounded-[8px] bg-ink noise grid-dark overflow-hidden p-8 md:p-12 mt-16">
            <div className="relative z-10">
              <p className="eyebrow eyebrow-olive">03 / Результат</p>
              <h2 className="display-2 text-white mt-4">Что получилось</h2>
              <p className="text-white/70 mt-3 max-w-2xl">{data.result.lead}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-9">
                {data.result.metrics.map((m, i) => (
                  <Reveal key={i} delay={i * 100} className="card-lift rounded-[4px] border border-moss/70 bg-white/[0.04] p-5">
                    <p className="font-display font-bold text-olive text-xl md:text-2xl leading-tight tnum">{m.value}</p>
                    <p className="mt-2 text-xs md:text-[13px] text-white/65 leading-relaxed">{m.label}</p>
                  </Reveal>
                ))}
              </div>
              {data.result.points && (
                <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {data.result.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-white/75">
                      <Icon name="check" size={17} className="text-moss shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-7 text-sm text-white/60 max-w-2xl leading-relaxed">{data.result.text}</p>
            </div>
          </Reveal>

          {/* плашка-вывод */}
          <Reveal className="rounded-[6px] bg-olive text-ink p-7 md:p-10 flex flex-col md:flex-row gap-6 mt-14">
            <span className="w-14 h-14 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="target" size={28} /></span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">Что этот кейс показывает</p>
              <p className="display-3 mt-3 leading-relaxed text-[1.02rem] md:text-lg">{data.takeaway}</p>
            </div>
          </Reveal>

          <Reveal className="flex flex-wrap items-center gap-4 mt-10">
            <Link to="/keysy" className="btn-outline">
              <span className="rotate-180 inline-flex"><Icon name="arrow-right" size={18} /></span> Назад к кейсам
            </Link>
            <CtaLink />
          </Reveal>
        </div>
      </section>

      {/* навигация между кейсами */}
      <section className="bg-mist border-y border-olive/50">
        <div className="wrap py-6 grid sm:grid-cols-2 gap-4">
          {cases.filter((c) => c.slug !== data.slug).slice(0, 2).map((c) => (
            <Link key={c.slug} to={`/keysy/${c.slug}`} className="group flex items-center justify-between gap-4 rounded-[4px] border border-ink/12 bg-white px-5 py-4 card-lift hover:border-moss">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss">Следующий кейс</p>
                <p className="font-display font-semibold mt-1 group-hover:text-moss transition-colors duration-300">{c.name}</p>
                <p className="text-xs text-ink/50 mt-0.5">{c.subtitle}</p>
              </div>
              <span className="text-moss group-hover:translate-x-1.5 transition-transform duration-300"><Icon name="arrow-right" size={20} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* финальный CTA */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="wrap relative z-10 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-start">
          <div>
            <SectionHead
              dark
              code="Хотите так же?"
              title={<>Начнём с диагностики <span className="text-olive">вашей воронки</span></>}
              sub="Кейсы – это чужие проекты. Диагностика покажет вашу картину: где система теряет деньги и что с этим делать."
            />
            <Reveal delay={150}>
              <div className="mt-8 space-y-3">
                {["30 минут разговора – бесплатно", "Честный ответ о потенциале", "0 обязательств после звонка"].map((x) => (
                  <p key={x} className="flex gap-3 text-sm text-white/75"><Icon name="check" size={18} className="text-moss shrink-0 mt-0.5" />{x}</p>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div id="lead-form" className="scroll-mt-28">
              <LeadForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
