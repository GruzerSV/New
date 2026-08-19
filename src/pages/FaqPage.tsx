import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { AccItem, CtaLink, Reveal, SectionHead, usePageMeta } from "../components/ui";
import { faqSections } from "../data/faq";

export default function FaqPage() {
  usePageMeta(
    "Частые вопросы про удалённый отдел маркетинга | Gruzer & Ko",
    "20 вопросов и ответов про модель Gruzer & Ko: аудит, команда и процессы, цены и выкуп, гарантии и риски."
  );
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Record<string, number | null>>({ s0: 0, s1: 0, s2: 0, s3: 0, s4: 0 });

  return (
    <>
      <PageHero
        crumbs={[{ label: "FAQ" }]}
        eyebrow="FAQ · 5 тем, 20 вопросов"
        title={["Всё, что спрашивают", "до подписания договора"]}
        sub="Собрали вопросы, которые чаще всего звучат на диагностике. Не нашли свой — оставьте заявку, ответим лично в течение рабочего дня."
      >
        <CtaLink>Задать свой вопрос</CtaLink>
      </PageHero>

      {/* якорная навигация по секциям */}
      <nav className="sticky top-[68px] md:top-[74px] z-40 bg-white border-b border-ink/10" aria-label="Разделы FAQ">
        <div className="wrap flex gap-1 overflow-x-auto py-2.5">
          {faqSections.map((s, i) => (
            <button
              key={s.title}
              onClick={() => {
                setActive(i);
                document.getElementById(`faq-s${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`shrink-0 px-4 py-2 rounded-[4px] font-semibold text-[13px] transition-all duration-300 cursor-pointer ${
                active === i ? "bg-moss text-white" : "text-ink/60 hover:text-moss hover:bg-mist"
              }`}
            >
              <span className="font-mono text-[10px] mr-2 opacity-70">0{i + 1}</span>
              {s.title}
            </button>
          ))}
        </div>
      </nav>

      <section className="bg-white section-pad">
        <div className="wrap max-w-4xl">
          {faqSections.map((s, si) => (
            <div key={s.title} id={`faq-s${si}`} className={`${si > 0 ? "mt-16" : ""} scroll-mt-36`}>
              <SectionHead
                code={`Раздел 0${si + 1}`}
                title={<span className="text-moss">{s.title}</span>}
              />
              <div className="mt-7 space-y-3">
                {s.items.map((it, qi) => {
                  const key = `s${si}`;
                  return (
                    <Reveal key={qi} delay={qi * 50}>
                      <AccItem
                        q={it.q}
                        a={it.a}
                        index={qi}
                        open={open[key] === qi}
                        onToggle={() => {
                          setActive(si);
                          setOpen((o) => ({ ...o, [key]: o[key] === qi ? null : qi }));
                        }}
                      />
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}

          <Reveal className="mt-16 rounded-[6px] bg-mist border border-olive p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center shrink-0"><Icon name="mail" size={24} /></span>
            <div className="flex-1">
              <h3 className="display-3">Остался вопрос, которого здесь нет?</h3>
              <p className="mt-2 text-sm text-ink/60">Напишите на <a href="mailto:contact@gruzer.by" className="text-moss font-semibold hover:underline">contact@gruzer.by</a> — или сразу на диагностику: за 30 минут разберём больше, чем за неделю переписки.</p>
            </div>
            <Link to="/kontakty" className="btn-outline shrink-0">Контакты</Link>
          </Reveal>
        </div>
      </section>

      {/* финальный CTA */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="wrap relative z-10 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-start">
          <div>
            <SectionHead dark code="Следующий шаг" title={<>Вместо двадцать первого вопроса — <span className="text-olive">диагностика</span></>} sub="Любой вопрос упирается в ваши цифры. Покажем их на диагностике: 30 минут, бесплатно, без обязательств." />
            <Reveal delay={150}>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  ["30", "минут разговор"],
                  ["0", "BYN стоимость"],
                  ["0", "обязательств"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-[4px] border border-moss/70 bg-white/[0.04] p-4 text-center">
                    <p className="font-display font-bold text-olive text-2xl tnum">{v}</p>
                    <p className="mt-1 text-[11px] text-white/60 uppercase font-mono tracking-wider">{l}</p>
                  </div>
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
