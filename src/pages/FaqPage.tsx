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
    "20 вопросов про модель Gruzer & Ko: отличие от агентства, экспресс-аудит, команда и процессы, цены и выкуп за 100 000 BYN, гарантии и риски."
  );
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Record<string, boolean>>({ "0-0": true });

  const toggle = (s: number, i: number) => {
    const k = `${s}-${i}`;
    setOpen((o) => ({ ...o, [k]: !o[k] }));
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "FAQ" }]}
        eyebrow="FAQ · 20 вопросов, 5 тем"
        title={["Частые вопросы"]}
        sub="Всё, что спрашивают на первом созвоне и перед подписанием договора. Без воды, по делу."
      >
        <CtaLink>Записаться на диагностику</CtaLink>
      </PageHero>

      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-6">?</div>
        <div className="wrap relative z-10 grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-14 items-start">
          {/* липкая навигация по темам */}
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Темы</p>
              <nav className="mt-5 flex lg:flex-col flex-wrap gap-2" aria-label="Разделы FAQ">
                {faqSections.map((s, i) => (
                  <button
                    key={s.title}
                    onClick={() => {
                      setActive(i);
                      document.getElementById(`faq-s${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`text-left px-4 py-3 rounded-[4px] text-sm font-semibold transition-all duration-300 cursor-pointer border ${
                      active === i ? "bg-moss text-white border-moss" : "bg-white text-ink/60 border-ink/12 hover:border-moss hover:text-moss"
                    }`}
                  >
                    <span className="font-mono text-[10px] mr-2 opacity-70 tnum">0{i + 1}</span>
                    {s.title}
                  </button>
                ))}
              </nav>
              <p className="mt-6 text-xs text-ink/45 leading-relaxed hidden lg:block">
                Не нашли ответ? На диагностике за 30 минут отвечаем на любые вопросы по вашей ситуации.
              </p>
            </Reveal>
          </div>

          {/* секции */}
          <div className="space-y-14">
            {faqSections.map((s, si) => (
              <div key={s.title} id={`faq-s${si}`} className="scroll-mt-28">
                <SectionHead
                  code={`Раздел 0${si + 1}`}
                  title={<span className="text-moss">{s.title}</span>}
                />
                <div className="space-y-3 mt-7">
                  {s.items.map((it, i) => (
                    <Reveal key={i} delay={i * 60}>
                      <AccItem
                        q={it.q}
                        a={it.a}
                        index={si * 4 + i}
                        open={!!open[`${si}-${i}`]}
                        onToggle={() => toggle(si, i)}
                      />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* финальный CTA */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="wrap relative z-10 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-start">
          <div>
            <SectionHead
              dark
              code="Финальный шаг"
              title={<>Остались <span className="text-olive">вопросы?</span></>}
              sub="Запишитесь на диагностику. 30 минут, бесплатно, без обязательств. Разберём вашу ситуацию и ответим на все вопросы."
            />
            <Reveal delay={150}>
              <div className="mt-8 space-y-3">
                {["Бесплатно. 30 минут. Без обязательств.", "Ответы на вопросы по вашей конкретной ситуации", "Честно скажем, если не сможем помочь"].map((x) => (
                  <p key={x} className="flex gap-3 text-sm text-white/75">
                    <Icon name="check" size={18} className="text-moss shrink-0 mt-0.5" /> {x}
                  </p>
                ))}
                <Link to="/kontakty" className="btn-outline-dark mt-5">Все контакты <Icon name="arrow-right" size={18} /></Link>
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
