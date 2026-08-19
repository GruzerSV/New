import React, { useState } from "react";
import { Icon } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { AccItem, CtaLink, Reveal, SectionHead, Stat, usePageMeta } from "../components/ui";
import { auditFaq } from "../data/faq";

const SYMPTOMS = [
  { t: "Реклама идёт, а какой канал приносит деньги — сказать невозможно", d: "Отчёты есть, сквозной аналитики нет. Бюджет распределяется по ощущениям и «исторически сложилось»." },
  { t: "Маркетолог или фрилансер «что-то делает», но продажи не растут", d: "Задачи выполняются, результат не измеряется. Никто не отвечает за воронку целиком." },
  { t: "Нет понятных цифр: CAC, LTV, ROMI считаются «на глаз»", d: "Без юнит-экономики невозможно понять, какие каналы масштабируются, а какие сжигают маржу." },
  { t: "Сайт и CRM живут отдельной жизнью, заявки теряются", d: "Лиды не доходят до продаж или остывают без обработки — и это видно только в конце месяца, когда план уже провален." },
  { t: "Продажи винят маркетинг, маркетинг — продажи. И оба правы", d: "Нет единого план-факта и общих цифр: каждый защищается своими отчётами." },
];

const DELIVERABLES = [
  { t: "Карта текущей воронки", d: "Все этапы с цифрами конверсий и отмеченными «дырами», где теряются лиды и деньги." },
  { t: "Оценка каждого канала", d: "Вердикт по каждому каналу: оставить, развивать или отключить — с расчётом, а не мнением." },
  { t: "3-5 гипотез роста", d: "С приоритизацией по соотношению «усилия / эффект» и оценкой потенциального результата." },
  { t: "Юнит-экономика", d: "Расчёт CAC, LTV и точки безубыточности по каналам: что можно масштабировать, что — чинить." },
  { t: "Пошаговый план на 90 дней", d: "С бюджетами, сроками и ожидаемым эффектом. Можно реализовать с нами, своей командой или кем угодно ещё." },
];

const STEPS = [
  { t: "Заявка и предоплата", term: "День 1", d: "Установочный звонок 15 минут: цели, контекст, доступы к аналитике, CRM и рекламным кабинетам. Фиксируем объём работ." },
  { t: "Погружение и разбор", term: "Дни 2-5", d: "Разбираем цифры и воронку, каналы и креативы, интервьюируем собственника и отдел продаж. Ищем, где система теряет деньги." },
  { t: "Презентация диагноза", term: "День 6-7", d: "Встреча 2 часа: что нашли, что делать, сколько это даст и сколько стоит. Отчёт и план на 90 дней — ваши, в любом случае." },
];

export default function Audit() {
  usePageMeta(
    "Экспресс-аудит маркетинга и продаж | Gruzer & Ko",
    "Экспресс-аудит маркетинга за 7 дней и 1 500 BYN: карта воронки, оценка каналов, юнит-экономика и план на 90 дней. Стоимость зачитывается в первый месяц."
  );
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Экспресс-аудит" }]}
        eyebrow="Экспресс-аудит · 7 дней"
        title={["Диагноз вашей системе", "маркетинга — за неделю"]}
        sub="Разберём воронку, каналы и цифры. Вы получите на руки план: что чинить первым, сколько это даст в деньгах и сколько будет стоить. Без воды и без «уникальных предложений»."
      >
        <CtaLink>Записаться на аудит</CtaLink>
      </PageHero>

      {/* стоимость строкой */}
      <section className="bg-mist border-b border-olive/50">
        <div className="wrap py-5 flex flex-wrap gap-x-10 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-ink/65">
          <span><span className="text-moss font-bold">Стоимость</span> 1 500 BYN</span>
          <span><span className="text-moss font-bold">Срок</span> 7 дней</span>
          <span><span className="text-moss font-bold">Презентация</span> 2 часа</span>
          <span><span className="text-moss font-bold">Зачёт</span> 100% в первый месяц отдела</span>
        </div>
      </section>

      {/* симптомы */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-8">01</div>
        <div className="wrap relative z-10">
          <SectionHead code="01 / Симптомы" title={<>Пять признаков, что системе <span className="text-moss">нужен диагноз</span></>} sub="Если узнаете себя хотя бы в двух пунктах — аудит окупится найденными «дырами» в первые недели." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {SYMPTOMS.map((s, i) => (
              <Reveal key={i} delay={i * 90} className={`card-lift rounded-[6px] border border-olive bg-white p-6 md:p-7 hover:border-moss ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                <span className="font-display font-bold text-olive text-2xl tnum">0{i + 1}</span>
                <h3 className="font-semibold text-[1rem] leading-snug mt-3">{s.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/60">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* что получите */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead code="02 / Результат" title={<>Что получите <span className="text-moss">на руки</span></>} sub="Пять артефактов — на ваших носителях, в вашем доступе. План написан так, чтобы его можно было реализовать без нас." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 mt-12">
            {DELIVERABLES.map((d, i) => (
              <Reveal key={i} delay={i * 80} className="flex gap-4 rounded-[6px] border border-ink/12 bg-white p-6 card-lift hover:border-moss">
                <span className="w-10 h-10 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center shrink-0"><Icon name="check" size={20} strokeWidth={2.6} /></span>
                <div>
                  <h3 className="font-semibold">{d.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{d.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* как проходит */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[11rem] md:text-[17rem] -left-6 top-6">03</div>
        <div className="wrap relative z-10">
          <SectionHead dark code="03 / Процесс" title={<>Как проходит аудит: <span className="text-olive">три шага за неделю</span></>} />
          <div className="relative mt-12 max-w-3xl">
            <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-olive/60" />
            <div className="space-y-9">
              {STEPS.map((s, i) => (
                <Reveal key={s.t} delay={i * 100} className="relative pl-10">
                  <span className="absolute left-0 top-1 w-4 h-4 rounded-full bg-moss border-[3px] border-ink pulse-dot" style={{ animationDelay: `${i * 400}ms` }} />
                  <div className="rounded-[6px] border border-white/12 bg-white/[0.04] p-6 md:p-7">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-display font-bold text-moss text-xl tnum">0{i + 1}</span>
                      <h3 className="display-3 text-white">{s.t}</h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-olive ml-auto">{s.term}</span>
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
          <SectionHead code="04 / Условия" title={<>Цена и условия — <span className="text-moss">коротко и без звёздочек</span></>} />
          <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-4xl">
            <Reveal className="card-lift rounded-[6px] border-2 border-moss bg-white p-8 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Стоимость</p>
              <p className="font-display font-bold text-5xl md:text-6xl mt-4 tnum">1 500 <span className="text-xl text-ink/50">BYN</span></p>
              <p className="mt-4 text-sm text-ink/60 leading-relaxed">Фиксированная, независимо от размера компании. Предоплата перед стартом, по договору.</p>
            </Reveal>
            <Reveal delay={120} className="card-lift rounded-[6px] border-2 border-moss bg-white p-8 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Зачёт в первый месяц</p>
              <p className="font-display font-bold text-5xl md:text-6xl mt-4 tnum">100<span className="text-moss">%</span></p>
              <p className="mt-4 text-sm text-ink/60 leading-relaxed">Если продолжаете с нами работу отдела — вся сумма аудита вычитается из первого месяца. Фактически аудит становится бесплатным.</p>
            </Reveal>
          </div>
          <Reveal delay={150} className="mt-6 max-w-4xl rounded-[6px] bg-olive text-ink p-6 md:p-8 flex gap-4">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="shield" size={24} /></span>
            <p className="text-[0.98rem] leading-relaxed font-medium">
              Если после аудита решите не работать с нами — план остаётся у вас и работает. Вы оплатили диагноз, а не «обязательство продолжить».
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4 mt-10 max-w-4xl">
            <Stat end={7} label="дней" sub="от заявки до презентации диагноза" />
            <Stat end={2} label="часа" sub="презентация с разбором каждого вывода" />
            <Stat end={90} label="дней плана" sub="пошаговый, с бюджетами и сроками" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div>
            <SectionHead code="05 / FAQ" title={<>Шесть вопросов <span className="text-moss">об аудите</span></>} />
            <Reveal delay={150}>
              <CtaLink className="btn-cta mt-8">Записаться на аудит</CtaLink>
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
            <SectionHead dark code="06 / Старт" title={<>Неделя на диагноз — <span className="text-olive">дальше решать вам</span></>} sub="Оставьте заявку: согласуем время установочного звонка и старт аудита. Обычно начинаем через 3-5 дней." />
            <div className="mt-8 rounded-[6px] border border-olive/50 bg-pine p-6 space-y-3">
              {[
                ["Пн", "установочный звонок и доступы"],
                ["Вт-Пт", "погружение: цифры, воронка, интервью"],
                ["След. неделя", "презентация диагноза и плана"],
              ].map(([d, x]) => (
                <p key={d} className="flex gap-4 text-sm text-white/75">
                  <span className="font-mono text-olive uppercase tracking-wider w-24 shrink-0">{d}</span>
                  {x}
                </p>
              ))}
            </div>
          </div>
          <Reveal delay={150}>
            <div id="lead-form" className="scroll-mt-28">
              <LeadForm title="Записаться на экспресс-аудит" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
