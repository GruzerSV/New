import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Icon, IconName } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { AccItem, CtaLink, Reveal, SectionHead, Stat, usePageMeta } from "../components/ui";
import { auditFaq } from "../data/faq";

const SYMPTOMS: { icon: IconName; t: string }[] = [
  { icon: "users", t: "Отдел продаж говорит, что лиды плохие, а маркетинг кивает на то, что продажи сливают заявки." },
  { icon: "clock", t: "Действий много, бюджеты тратятся, а реального роста нет. Бизнес ходит по кругу." },
  { icon: "search", t: "Есть ощущение, что где-то теряется прибыль, но непонятно где именно." },
  { icon: "doc", t: "Текущие подрядчики присылают отчеты по кликам и охватам, а не по деньгам в кассе." },
  { icon: "target", t: "Маркетинг не дает ожидаемых результатов, и вы не понимаете, в чем корень проблемы." },
];

const DELIVERABLES = [
  "Карта утечек бюджета с конкретными цифрами.",
  "Понимание, где вы теряете клиентов на пути от первого касания до оплаты.",
  "Список приоритетных задач: что чинить в первую очередь, что во вторую.",
  "Прогноз: сколько денег вы сэкономите или заработаете после исправлений.",
  "План на первые 3 месяца работы.",
];

const STEPS = [
  {
    t: "Диагностика",
    term: "30 минут, бесплатно",
    d: "Созваниваемся, обсуждаем цели, проблемы и текущую ситуацию. Понимаем, есть ли смысл двигаться дальше и какой объем данных нужно анализировать.",
  },
  {
    t: "Погружение и анализ",
    term: "1-2 недели",
    d: "Вы даете доступы к аналитике, CRM, рекламным кабинетам. Сергей Грузер лично разбирает воронки, каналы и отчеты.",
  },
  {
    t: "Разбор результатов",
    term: "1 час",
    d: "Показываем подробный документ с выявленными проблемами и точками роста. Даем план действий. Отвечаем на вопросы.",
  },
];

export default function Audit() {
  usePageMeta(
    "Экспресс-аудит маркетинга и продаж | Gruzer & Ko",
    "Экспресс-аудит системы маркетинга и продаж от Gruzer & Ko: 1 000 – 5 000 BYN, зачёт в первый месяц работы. Сергей Грузер лично находит утечки бюджета и узкие места."
  );
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Экспресс-аудит" }]}
        eyebrow="Входной продукт · 1 000 – 5 000 BYN"
        title={["Экспресс-аудит системы", "маркетинга и продаж"]}
        sub="Сергей Грузер лично находит утечки бюджета и узкие места. Показываем, где вы теряете деньги и что с этим делать."
      >
        <CtaLink>Записаться на диагностику</CtaLink>
        <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] text-olive">
          30 минут бесплатно. Дальше платный аудит.
        </span>
      </PageHero>

      {/* симптомы */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-6">01</div>
        <div className="wrap relative z-10">
          <SectionHead
            code="01 / Симптомы"
            title={<>Аудит нужен, если вы <span className="text-moss">узнали свою компанию</span></>}
            sub="Мы не делаем аудит ради галочки. Он решает конкретные управленческие проблемы."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {SYMPTOMS.map((s, i) => (
              <Reveal key={i} delay={i * 80} className="card-lift rounded-[6px] border border-olive bg-white p-6 md:p-7 hover:border-moss flex items-start gap-4">
                <span className="w-11 h-11 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center shrink-0">
                  <Icon name={s.icon} size={22} />
                </span>
                <p className="text-[0.95rem] leading-relaxed text-ink/75 pt-0.5">{s.t}</p>
              </Reveal>
            ))}
            <Reveal delay={400} className="rounded-[6px] bg-ink text-white p-6 md:p-7 flex items-start gap-4 noise">
              <span className="w-11 h-11 rounded-[4px] bg-moss text-white flex items-center justify-center shrink-0 relative z-10">
                <Icon name="bolt" size={22} />
              </span>
              <p className="text-[0.95rem] leading-relaxed text-white/80 pt-0.5 relative z-10">
                Совпало два пункта и больше? Это повод начать с бесплатной диагностики — 30 минут.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* что получите */}
      <section className="bg-white section-pad">
        <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
          <div className="lg:sticky lg:top-32 self-start">
            <SectionHead
              code="02 / Результат"
              title={<>Не отчёт на 50 страниц <span className="text-moss">воды</span></>}
              sub="Вы получаете конкретную карту действий и независимую оценку ситуации без прикрас."
            />
            <Reveal delay={150}>
              <div className="mt-8 rounded-[6px] bg-mist border border-olive p-6 max-w-md">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Формат</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  Подробный документ + презентация результатов на 1 час с ответами на вопросы.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="space-y-4">
            {DELIVERABLES.map((d, i) => (
              <Reveal key={i} delay={i * 80} className="card-lift flex items-start gap-4 rounded-[6px] border border-ink/12 bg-white p-5 md:p-6 hover:border-moss">
                <span className="w-9 h-9 rounded-[4px] bg-moss text-white flex items-center justify-center shrink-0 font-mono text-xs font-bold tnum">
                  {i + 1}
                </span>
                <p className="text-[0.97rem] leading-relaxed text-ink/80 pt-1">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* как проходит */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[11rem] md:text-[17rem] -left-6 top-8">03</div>
        <div className="wrap relative z-10">
          <SectionHead dark code="03 / Процесс" title={<>Три шага <span className="text-olive">до полной ясности</span></>} />
          <div className="relative mt-12 max-w-3xl">
            <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-olive/60" />
            <div className="space-y-8">
              {STEPS.map((s, i) => (
                <Reveal key={s.t} delay={i * 100} className="relative pl-10 md:pl-14">
                  <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-moss border-[3px] border-ink pulse-dot" style={{ animationDelay: `${i * 350}ms` }} />
                  <div className="card-lift rounded-[6px] border border-white/12 bg-white/[0.04] p-6 md:p-7 hover:border-olive">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-display font-bold text-moss text-xl tnum">0{i + 1}</span>
                      <h3 className="display-3 text-white">{s.t}</h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-olive ml-auto border border-olive/40 rounded-[3px] px-2.5 py-1">
                        {s.term}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* цена и условия */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead code="04 / Цена" title={<>Сколько стоит и <span className="text-moss">как зачитывается</span></>} />
          <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-4xl">
            <Reveal className="card-lift rounded-[6px] border-2 border-moss bg-white p-7 md:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Стоимость аудита</p>
              <p className="font-display font-bold text-4xl md:text-[2.6rem] mt-4 tnum leading-tight">1 000 – 5 000 BYN</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                Точная сумма зависит от масштаба бизнеса, количества каналов и сложности воронки. Озвучиваем на диагностике, когда
                видим объем работы.
              </p>
            </Reveal>
            <Reveal delay={120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">Зачет в первый месяц</p>
              <p className="font-display font-bold text-4xl md:text-[2.6rem] mt-4 tnum leading-tight text-moss">100% суммы</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                Если после аудита вы решаете работать с нами в формате удаленного отдела, стоимость аудита полностью идет в счет
                первого месяца. Фактически аудит для вас получается бесплатным.
              </p>
            </Reveal>
          </div>
          <Reveal delay={160} className="mt-6 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex gap-4 max-w-4xl">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="shield" size={24} /></span>
            <p className="text-[0.95rem] leading-relaxed font-medium">
              Если решаете не работать – остаетесь с картой ошибок и планом на 3 месяца. Можете отдать его любому подрядчику и
              получить результат без нас.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div>
            <SectionHead code="05 / FAQ" title={<>Вопросы <span className="text-moss">про аудит</span></>} />
            <Reveal delay={150}>
              <div className="mt-8 grid grid-cols-3 gap-3 max-w-sm">
                <Stat end={30} label="минут" sub="бесплатная диагностика" format={false} />
                <Stat end={1} suffix="-2" label="недели" sub="длится аудит" format={false} />
                <Stat end={100} suffix="%" label="зачёт" sub="в первый месяц" format={false} />
              </div>
            </Reveal>
          </div>
          <div className="space-y-3">
            {auditFaq.map((it, i) => (
              <Reveal key={i} delay={i * 60}>
                <AccItem q={it.q} a={it.a} index={i} open={faqOpen === i} onToggle={() => setFaqOpen(faqOpen === i ? null : i)} />
              </Reveal>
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
              code="06 / Следующий шаг"
              title={<>Начнем <span className="text-olive">с диагностики?</span></>}
              sub="30 минут, бесплатно. Разберем вашу ситуацию и скажем, есть ли смысл в платном аудите."
            />
            <Reveal delay={150}>
              <div className="mt-8 space-y-3">
                {["Бесплатно. 30 минут. Без обязательств.", "Честно скажем, если аудит вам не нужен", "Если нужен — озвучим точную стоимость"].map((x) => (
                  <p key={x} className="flex gap-3 text-sm text-white/75">
                    <Icon name="check" size={18} className="text-moss shrink-0 mt-0.5" /> {x}
                  </p>
                ))}
              </div>
              <Link to="/produkt" className="btn-outline-dark mt-8">Как устроен отдел <Icon name="arrow-right" size={18} /></Link>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div id="lead-form" className="scroll-mt-28">
              <LeadForm title="Записаться на диагностику" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
