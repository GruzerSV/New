import React from "react";
import { Icon } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { CtaLink, FounderPhoto, Reveal, SectionHead, usePageMeta } from "../components/ui";

const PRINCIPLES = [
  { n: "01", t: "Классика первична", d: "Сначала исследование и стратегия, потом инструменты. Не наоборот." },
  { n: "02", t: "Никаких недомаркетологов", d: "В команде только те, кто реально умеет. Не «посмотрел вебинар и стал профи»." },
  { n: "03", t: "Автономность", d: "Клиент не должен тратить время на управление маркетингом. Мы строим систему, которая работает без него." },
  { n: "04", t: "Прозрачность", d: "Клиент видит цифры, отчёты, воронки. Никаких чёрных ящиков." },
  { n: "05", t: "Ограниченный набор клиентов", d: "Не более 5 одновременно. Иначе качество падает." },
];

const NOT_DO = [
  "Не продаём услуги по прайсу. Не бывает «закажите у нас только SMM за 2000 BYN».",
  "Не работаем с микро-бизнесом и стартапами без бюджета. Если у вас нет денег на системный маркетинг, мы не поможем.",
  "Не обещаем чудес. Рост продаж на 300% за месяц – это маркетинг-казино, а не работа.",
  "Не используем нейросетки как замену мышления. AI – инструмент, не стратегия.",
];

const TEAM_ROLES = [
  { icon: "compass" as const, t: "Стратег", d: "Сергей Грузер" },
  { icon: "megaphone" as const, t: "Маркетолог-проектировщик", d: "воронки, гипотезы, позиционирование" },
  { icon: "bolt" as const, t: "Трафик-специалист", d: "контекст, таргет, SEO" },
  { icon: "note" as const, t: "Контент-блок", d: "копирайтер, дизайнер, видеограф" },
  { icon: "code" as const, t: "IT-инженер", d: "сайт, CRM, интеграции" },
  { icon: "chart" as const, t: "Аналитик", d: "отчёты, дашборды, утечки" },
];

export default function About() {
  usePageMeta(
    "О компании Gruzer & Ko: маркетинговый инжиниринг",
    "Gruzer & Ko — не агентство: модель Build-Operate-Transfer. Строим отделы маркетинга, управляем ими и передаём в собственность. Основатель — Сергей Грузер, 15+ лет в маркетинге."
  );

  return (
    <>
      <PageHero
        crumbs={[{ label: "О компании" }]}
        eyebrow="Gruzer&Ko"
        title={["Мы не агентство.", "И это принципиально."]}
        sub="Мы строим отделы маркетинга, управляем ими и передаём в собственность. Без кликов ради кликов, без отчётов на 50 страниц, без «трендового дизайна 2026»."
      >
        <a
          href="#founder"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("founder")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="btn-cta"
        >
          Познакомиться с основателем <Icon name="arrow-right" size={20} />
        </a>
      </PageHero>

      {/* манифест */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-8">01</div>
        <div className="wrap relative z-10 max-w-4xl">
          <SectionHead code="01 / Манифест" title={<>Почему мы <span className="text-moss">не агентство</span></>} />
          <Reveal delay={120}>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-ink/75">
              <p>
                Агентство продаёт услуги по прайсу. SMM отдельно, контекст отдельно, сайт отдельно. Никто не отвечает за систему
                целиком. Результат: «мы вам сделали 15 постов».
              </p>
              <p>
                Мы продаём не услуги. Мы продаём результат в виде работающего механизма. Стратег, команда, процессы, автоматизация –
                всё связано в одну систему. Владелец ставит бизнес-цель и получает отчёт. Не лезет в операционку, не управляет
                подрядчиками, не тратит время на маркетинг.
              </p>
              <p className="font-display font-semibold text-lg md:text-2xl text-ink leading-snug pt-2">
                Это модель <span className="text-moss">Build-Operate-Transfer</span>. Создаём систему, управляем ей, передаём в
                собственность.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* основатель */}
      <section id="founder" className="bg-white section-pad scroll-mt-24">
        <div className="wrap grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-start">
          <Reveal className="flex flex-col items-center gap-5">
            <FounderPhoto size={280} className="!w-[150px] !h-[150px] md:!w-[280px] md:!h-[280px]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">основатель · стратег</span>
          </Reveal>
          <div>
            <SectionHead code="02 / Основатель" title={<>Сергей <span className="text-moss">Грузер</span></>} sub="Основатель Gruzer&Ko. В маркетинге больше 15 лет." />
            <Reveal delay={120}>
              <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-ink/75 max-w-2xl">
                <p>
                  За это время рынок изменился до неузнаваемости. Но последнее изменение самое радикальное: нейросетки и хайп
                  вытеснили классический маркетинг. Все побежали за трендами, забыв про исследования, сегментацию,
                  позиционирование и ценообразование.
                </p>
                <p>
                  Я приверженец классики. <strong className="text-ink">Сначала думаем, потом делаем.</strong> Не наоборот.
                </p>
              </div>
              <div className="mt-7 rounded-[6px] bg-olive text-ink p-6 md:p-8 max-w-2xl flex gap-5">
                <span className="font-display font-bold text-4xl shrink-0 tnum">5</span>
                <div>
                  <p className="font-semibold">Почему не больше 5 клиентов одновременно</p>
                  <p className="mt-2 text-[0.92rem] leading-relaxed">
                    Качество падает, если распыляться. Я лично веду стратегию и управление для каждого клиента. Поэтому работаю
                    только с теми, кому реально могу помочь.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* как пришли к модели */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[11rem] md:text-[17rem] -left-6 top-8">03</div>
        <div className="wrap relative z-10 max-w-4xl">
          <SectionHead dark code="03 / Путь" title={<>От услуг <span className="text-olive">к системам</span></>} />
          <Reveal delay={120}>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-white/75">
              <p>
                За 15 лет в маркетинге мы видели одну и ту же картину. Собственник нанимает маркетолога, тот не тянет. Нанимает
                агентство, получает отчёты по кликам. Пробует «гуру» после вебинаров, сливает бюджет.
              </p>
              <p>
                Проблема не в людях и не в агентствах. Проблема в том, что никто не отвечает за систему целиком. Каждый делает свой
                кусок, но никто не связывает это в работающий механизм.
              </p>
              <p className="text-white">
                Так появилась модель Gruzer&amp;Ko. Не набор услуг, а готовый отдел с управленцем. Не подрядчик, а внешний
                департамент. Не отчёт на бумаге, а <strong className="text-olive">работающая система</strong>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* принципы */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead code="04 / Принципы" title={<>Пять правил, которые мы <span className="text-moss">не нарушаем</span></>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 90} className={`card-lift rounded-[6px] border border-olive bg-white p-6 md:p-7 hover:border-moss ${i === 3 ? "lg:col-span-1" : ""} ${i === 4 ? "lg:col-span-2" : ""}`}>
                <div className="flex items-center gap-4">
                  <span className="font-display font-bold text-moss text-2xl tnum">{p.n}</span>
                  <span className="h-[2px] flex-1 bg-olive/60" />
                </div>
                <h3 className="display-3 mt-4">{p.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* что НЕ делаем */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap">
          <SectionHead code="05 / Границы" title={<>Четыре жёстких <span className="text-moss">«нет»</span></>} sub="Границы – часть продукта. Они экономят время обеим сторонам." />
          <div className="grid sm:grid-cols-2 gap-6 mt-12 max-w-4xl">
            {NOT_DO.map((x, i) => (
              <Reveal key={i} delay={i * 90} className="card-lift rounded-[6px] border border-ink/12 bg-mist/60 p-6 md:p-7 hover:border-moss">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center shrink-0">
                    <Icon name="cross" size={18} strokeWidth={2.6} />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">Нет {i + 1}</span>
                </div>
                <p className="mt-3.5 text-[0.95rem] leading-relaxed text-ink/70">{x}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* команда */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-8 bottom-4">06</div>
        <div className="wrap relative z-10">
          <SectionHead
            code="06 / Команда"
            title={<>Кто работает <span className="text-moss">над проектами</span></>}
            sub="В ядро обычно входят 5-8 человек. Состав меняется под задачи конкретного бизнеса. Все специалисты из пула Gruzer&Ko – проверенные люди, которые уже работали в других проектах."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {TEAM_ROLES.map((r, i) => (
              <Reveal key={r.t} delay={i * 70} className="card-lift rounded-[6px] border border-olive bg-white p-5 md:p-6 hover:border-moss flex items-center gap-4">
                <span className="w-11 h-11 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center shrink-0"><Icon name={r.icon} size={22} /></span>
                <div>
                  <p className="font-semibold">{r.t}</p>
                  <p className="text-xs text-ink/55 mt-0.5">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150} className="mt-8 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex gap-4 max-w-4xl">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="users" size={24} /></span>
            <p className="text-[0.95rem] leading-relaxed font-medium">
              Мы не нанимаем людей под вас с улицы. Мы выделяем проверенных специалистов из своего пула. Это быстрее, надёжнее и
              дешевле, чем строить штат с нуля.
            </p>
          </Reveal>
        </div>
      </section>

      {/* финальный CTA */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="wrap relative z-10 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-start">
          <div>
            <SectionHead
              dark
              code="07 / Знакомство"
              title={<>Хотите увидеть, как это работает <span className="text-olive">на практике?</span></>}
              sub="Запишитесь на диагностику. 30 минут, бесплатно, без обязательств. Разберём вашу ситуацию и скажем, сможем ли помочь."
            />
            <Reveal delay={150}>
              <div className="mt-8 space-y-3">
                {["Бесплатно. 30 минут. Без обязательств.", "Разбор вашей воронки и цифр", "Честный ответ: есть ли потенциал"].map((x) => (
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
