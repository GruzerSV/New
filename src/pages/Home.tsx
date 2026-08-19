import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Diamond, Icon, IconName } from "../components/icons";
import LeadForm from "../components/LeadForm";
import {
  AccItem,
  CtaLink,
  FounderPhoto,
  Marquee,
  Modal,
  Reveal,
  SectionHead,
  Stat,
  useInView,
  usePageMeta,
} from "../components/ui";
import { homeFaq } from "../data/faq";

/* ---------- данные блоков ---------- */

const FITS = [
  "Компания со штатом 50-100 человек",
  "Маркетинг держится на одном человеке или не работает совсем",
  "Пробовали агентства и получили отчёты по кликам, а не продажи",
  "Нанимали «гуру» после вебинаров и слили бюджет",
  "У собственника нет времени управлять маркетингом лично",
];

const UNFITS = [
  "Микробизнес и стартапы без бюджета",
  "Тем, кто ищет «только SMM за 2000 BYN»",
  "Тем, кто ждёт рост продаж на 300% за месяц",
];

const STAGES = [
  {
    t: "Диагностика и аудит",
    term: "бесплатный созвон 30 мин",
    d: "Сначала созваниваемся на 30 минут. Это бесплатно. Понимаем, подходим ли мы друг другу по масштабу. Если да – делаем глубокий экспресс-аудит. Он платный, но если после него вы берёте отдел, стоимость аудита идёт в зачёт первого месяца.",
  },
  {
    t: "Сборка отдела",
    term: "2-4 недели",
    d: "Подбираем команду под задачи клиента. Обучаем тонкостям продукта. Выстраиваем процессы. Запускаем.",
  },
  {
    t: "Работа и оптимизация",
    term: "10-11 месяцев",
    d: "Команда работает автономно, управляет Сергей Грузер. Тестируем гипотезы, ошибаемся, корректируем. Клиент видит цифры и отчёты, не лезет в операционку.",
  },
  {
    t: "Автоматизация",
    term: "параллельно",
    d: "Связываем CRM, аналитику, воронки. Убираем ручной труд. Маркетинг становится предсказуемым механизмом.",
  },
  {
    t: "Отдел ваш",
    term: "по желанию",
    d: "Через год, если захотите, передадим отдел вам. Обученная команда, настроенные процессы, автоматизация – всё остаётся у вас. Не захотите – продолжаем работать на тех же условиях.",
  },
];

const MODULES: { icon: IconName; t: string; items: string[] }[] = [
  {
    icon: "megaphone",
    t: "Маркетинг и лидогенерация",
    items: [
      "Контекстная реклама с ROI, а не с кликами",
      "SEO по коммерческим запросам",
      "SMM, который приносит заявки, а не лайки",
      "Интерактивные воронки: квизы, калькуляторы",
      "Продающие тексты и смыслы",
      "Маркетинг на своих данных: CRM, а не сторонние куки",
    ],
  },
  {
    icon: "code",
    t: "IT и автоматизация",
    items: [
      "Сайты-конвертеры",
      "Кастомные CRM под процессы клиента",
      "Умные калькуляторы с интеграцией в CRM",
      "AI-агенты для закрытия типовых вопросов",
      "Big Data и единая панель управления",
    ],
  },
  {
    icon: "chart",
    t: "Аналитика и управление",
    items: [
      "Экспресс-аудит текущей системы",
      "Омниканальная связка: сайт, соцсети, офлайн в одну базу",
      "Автоматизация рутины: CRM, склад, финансы",
    ],
  },
  {
    icon: "pen",
    t: "Дизайн и контент",
    items: ["UX/UI-проектирование", "Видеоконтент, который работает на продажи", "Полиграфия, презентации, инфографика"],
  },
];

const COMPARE_ROWS: [string, string, string, string][] = [
  ["Ответственность", "Один человек – не тянет всё", "Размыта по подрядчикам", "Один стратег плюс команда"],
  ["Управление", "Владелец сам менеджит", "Владелец сам ставит ТЗ", "Управляет основатель"],
  ["Результат", "«Я сделал посты»", "«Мы привели 200 кликов»", "Заявки, продажи, окупаемость"],
  ["Стоимость", "2-3 тыс. за одного", "Зависит от прайса", "10 тыс. за команду"],
  ["Уход в отпуск", "Да", "Нет, но сменяются подрядчики", "Нет – команда автономна"],
];

const TEAM_ROLES = [
  "маркетолог",
  "таргетолог",
  "директолог",
  "SEO-специалист",
  "SMM-специалист",
  "копирайтер",
  "дизайнер",
  "UX/UI-проектировщик",
  "видеограф",
  "IT-специалист",
  "фронтенд-разработчик",
  "CRM-интегратор",
  "AI-инженер",
  "BI-разработчик",
  "аналитик",
];

const BUYOUT_MONTHS = [
  { m: "Месяц 1", t: "Диагностика и аудит" },
  { m: "Месяцы 1-2", t: "Сборка отдела" },
  { m: "Месяцы 2-11", t: "Работа и оптимизация" },
  { m: "Месяцы 6-11", t: "Автоматизация" },
  { m: "Месяц 12", t: "Отдел ваш" },
];

const PRINCIPLES = [
  "Не продаём услуги по прайсу. Не бывает «закажите у нас только SMM за 2000 BYN».",
  "Не работаем с микробизнесом и стартапами без бюджета. Если у вас нет денег на системный маркетинг – мы не поможем.",
  "Не обещаем чудес. Рост продаж на 300% за месяц – это маркетинг-казино, а не работа.",
  "Не используем нейросетки как замену мышления. AI – инструмент, не стратегия.",
];

const MARQUEE_DIRS = [
  "Контекстная реклама",
  "SEO",
  "SMM",
  "Квизы и калькуляторы",
  "CRM и интеграции",
  "AI-агенты",
  "Big Data",
  "UX/UI",
  "Видеоконтент",
  "Аналитика",
];

const MARQUEE_STAGES = ["Диагностика и аудит", "Сборка отдела", "Работа и оптимизация", "Автоматизация", "Отдел ваш"];

/* ---------- страница ---------- */

export default function Home() {
  usePageMeta(
    "Аренда готового отдела маркетинга | Gruzer & Ko",
    "Gruzer & Ko — аренда готового отдела маркетинга с правом выкупа: фикс 10 000 BYN/мес, команда 5-10 специалистов, выкуп за 100 000 BYN через год. Бесплатная диагностика за 30 минут."
  );

  return (
    <>
      {/* 1. Hero */}
      <Hero />
      {/* 2. Фильтр аудитории */}
      <Filter />
      {/* 3. Проблема */}
      <Problem />
      {/* 4. Решение */}
      <Solution />
      {/* бегущая строка с направлениями */}
      <Marquee items={MARQUEE_DIRS} duration={34} />
      {/* 5. Этапы */}
      <Stages />
      {/* 6. Цифры */}
      <Economy />
      {/* 7. Что внутри */}
      <Modules />
      {/* 8. Сравнение */}
      <Comparison />
      {/* бегущая строка с этапами — перед блоком выкупа */}
      <Marquee items={MARQUEE_STAGES} duration={32} />
      {/* 9. Бонус: выкуп */}
      <Buyout />
      {/* 10. Основатель */}
      <Founder />
      {/* 11. Принципы */}
      <Principles />
      {/* 12. FAQ */}
      <Faq />
      {/* 13. Финальный CTA */}
      <FinalCta />
    </>
  );
}

/* ---------- 1. Hero ---------- */
function Hero() {
  return (
    <section className="relative bg-ink noise grid-dark overflow-hidden">
      <div className="ghost-num ghost-num-dark text-[38vw] md:text-[26rem] -right-10 -bottom-28 select-none">GK</div>
      <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-moss/10 to-transparent pointer-events-none" />
      <div className="wrap relative z-10 pt-12 md:pt-20 pb-14 md:pb-20">
        <p className="eyebrow eyebrow-olive">Маркетинговый инжиниринг</p>
        <h1 className="display-1 text-white mt-6 max-w-4xl">
          <span className="lm">
            <span style={{ animationDelay: "60ms" }}>Аренда готового</span>
          </span>
          <span className="lm">
            <span style={{ animationDelay: "180ms" }}>отдела маркетинга</span>
          </span>
        </h1>
        <Reveal delay={260}>
          <p className="lead text-white/80 mt-6 max-w-2xl">
            Для компаний со штатом 50-100 человек. Строим систему, управляем ей, вы получаете заявки и продажи. Без найма, без
            обучения, без управления.
          </p>
        </Reveal>
        <Reveal delay={340}>
          <div className="mt-9">
            <CtaLink className="btn-cta !px-8">Записаться на бесплатную диагностику</CtaLink>
            <p className="mt-4 font-mono text-[11px] md:text-xs uppercase tracking-[0.2em] text-olive">
              30 минут. Разберём вашу ситуацию и честно скажем, сможем ли помочь.
            </p>
          </div>
        </Reveal>
        <Reveal delay={420}>
          <div className="grid sm:grid-cols-3 gap-4 mt-12 max-w-3xl">
            <Stat dark end={15} suffix="+" label="лет" sub="в маркетинге и продажах" format={false} />
            <Stat dark end={5} label="клиентов" sub="максимум одновременно" format={false} />
            <Stat dark end={1} label="точка ответственности" sub="основатель отвечает за результат" format={false} />
          </div>
        </Reveal>
      </div>
      <div className="wrap relative z-10 pb-6 -mt-4">
        <span className="scroll-cue inline-flex flex-col items-center gap-2 text-olive/70 font-mono text-[10px] uppercase tracking-[0.28em]">
          листайте <Icon name="arrow-down" size={16} />
        </span>
      </div>
    </section>
  );
}

/* ---------- 2. Фильтр ---------- */
function Filter() {
  return (
    <section className="relative bg-white grid-light section-pad overflow-hidden">
      <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-6">01</div>
      <div className="wrap relative z-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
        <div>
          <SectionHead code="01 / Проверьте себя" title={<>Кому это <span className="text-moss">подходит</span></>} />
          <div className="mt-9 space-y-3">
            {FITS.map((f, i) => (
              <Reveal key={f} delay={i * 70} className="flex items-start gap-4 rounded-[6px] border border-ink/10 bg-white p-4 md:p-5 card-lift hover:border-moss">
                <span className="font-display font-bold text-2xl text-olive shrink-0 tnum w-10">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-[0.98rem] leading-relaxed text-ink/80 pt-1">{f}</p>
                <span className="ml-auto text-moss shrink-0 mt-1"><Icon name="check" size={20} strokeWidth={2.4} /></span>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="lg:pt-24">
          <Reveal>
            <h3 className="display-2 text-ink">Кому это <span className="text-ink/35">НЕ подходит</span></h3>
          </Reveal>
          <div className="mt-8 space-y-3">
            {UNFITS.map((u, i) => (
              <Reveal key={u} delay={i * 90} className="flex items-start gap-4 rounded-[6px] bg-mist p-4 md:p-5">
                <span className="w-8 h-8 rounded-[4px] bg-ink/10 text-ink/50 flex items-center justify-center shrink-0">
                  <Icon name="cross" size={16} strokeWidth={2.6} />
                </span>
                <p className="text-[0.95rem] leading-relaxed text-ink/60 pt-1">{u}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="mt-8 text-sm text-ink/55 leading-relaxed border-l-2 border-olive pl-4">
              Если вы узнали себя в первом списке — на диагностике за 30 минут разберём вашу ситуацию и честно скажем, сможем ли
              помочь. Если во втором — сэкономим время друг другу уже на первом созвоне.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Проблема ---------- */
function Problem() {
  return (
    <section className="bg-white section-pad">
      <div className="wrap">
        <SectionHead
          code="02 / Проблема"
          title={<>Почему стандартные варианты <span className="text-moss">не работают</span></>}
        />
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <Reveal className="card-lift rounded-[6px] border border-ink/12 bg-white p-7 md:p-9 hover:border-moss">
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.18em] bg-olive text-ink rounded-[3px] px-2.5 py-1.5">
              не решает задачу
            </span>
            <h3 className="display-3 mt-5 text-xl">Штатный маркетолог</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              Один человек за 2-3 тыс. BYN. Не знает всего, не успевает, уходит в отпуск или декрет. Владелец сам становится его
              менеджером. Увольняется — и всё начинается заново.
            </p>
          </Reveal>
          <Reveal delay={120} className="card-lift rounded-[6px] border border-ink/12 bg-white p-7 md:p-9 hover:border-moss">
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.18em] bg-olive text-ink rounded-[3px] px-2.5 py-1.5">
              не решает задачу
            </span>
            <h3 className="display-3 mt-5 text-xl">Агентство</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              Продают услуги по прайсу. SMM отдельно, контекст отдельно, сайт отдельно. Никто не отвечает за систему целиком.
              Результат: «мы вам сделали 15 постов».
            </p>
          </Reveal>
        </div>
        <Reveal delay={160} className="mt-6 rounded-[6px] bg-moss text-white p-7 md:p-10 relative overflow-hidden">
          <span className="ghost-num ghost-num-dark text-[9rem] -right-2 -bottom-8">3</span>
          <div className="relative z-10 grid md:grid-cols-[auto_1fr] gap-6 items-start">
            <span className="w-14 h-14 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0">
              <Icon name="layers" size={28} />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-olive">Третий путь</p>
              <p className="display-3 mt-3 leading-relaxed md:text-xl">
                Gruzer&amp;Ko – внешний департамент маркетинга. Стратег плюс команда по цене одного штатного маркетолога. Вы ставите
                бизнес-цель и получаете результат. Без погружения в маркетинг.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 4. Решение ---------- */
function Solution() {
  return (
    <section className="relative bg-white grid-light section-pad overflow-hidden">
      <div className="ghost-num text-[11rem] md:text-[17rem] -left-8 top-8">03</div>
      <div className="wrap relative z-10">
        <SectionHead
          code="03 / Решение"
          title={<>Что вы <span className="text-moss">получаете</span></>}
          sub="Не набор услуг, а готовую инфраструктуру лидогенерации и продаж."
        />
        <div className="grid lg:grid-cols-3 gap-6 mt-12">
          <Reveal className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss flex flex-col">
            <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name="compass" size={24} /></span>
            <h3 className="display-3 mt-6">Стратег</h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-moss mt-1.5">Сергей Грузер</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 flex-1">
              Определяет цели, выбирает инструменты, управляет командой. Не делегирует ответственность.
            </p>
          </Reveal>
          <Reveal delay={120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss flex flex-col">
            <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name="users" size={24} /></span>
            <h3 className="display-3 mt-6">Исполнительная команда</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">Состав меняется под задачи конкретного бизнеса:</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {TEAM_ROLES.map((r) => (
                <span key={r} className="font-mono text-[11px] px-2 py-1 rounded-[3px] bg-olive/40 text-ink/80">{r}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={240} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss flex flex-col">
            <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name="target" size={24} /></span>
            <h3 className="display-3 mt-6">Единая точка ответственности</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65 flex-1">
              Не 5-10 подрядчиков, а одна компания в лице основателя, которая отвечает за результат.
            </p>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <p className="mt-10 text-center font-display font-semibold text-lg md:text-2xl max-w-3xl mx-auto leading-snug">
            Вы ставите бизнес-цель и получаете отчёт. <span className="text-moss">Не нанимаете, не обучаете, не увольняете.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 5. Этапы ---------- */
function Stages() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-white section-pad border-t border-ink/8">
      <div className="wrap">
        <SectionHead code="04 / Этапы" title={<>Как это <span className="text-moss">работает</span></>} />
        <Reveal className="mt-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Этапы работы">
            {STAGES.map((s, i) => (
              <button
                key={s.t}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`px-4 py-3 rounded-[4px] font-semibold text-sm transition-all duration-300 cursor-pointer border ${
                  active === i
                    ? "bg-moss text-white border-moss scale-[1.03]"
                    : "bg-white text-ink/65 border-ink/15 hover:border-moss hover:text-moss"
                }`}
              >
                <span className="font-mono text-[11px] mr-2 opacity-70 tnum">0{i + 1}</span>
                {s.t}
              </button>
            ))}
          </div>
          <div key={active} className="menu-item-in mt-6 rounded-[6px] border border-olive bg-mist/60 p-7 md:p-10 grid md:grid-cols-[auto_1fr] gap-7">
            <span className="font-display font-bold text-6xl md:text-7xl text-moss tnum leading-none">0{active + 1}</span>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="display-2">{STAGES[active].t}</h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50 border border-ink/15 rounded-[3px] px-2.5 py-1">
                  {STAGES[active].term}
                </span>
              </div>
              <p className="mt-4 text-ink/70 leading-relaxed max-w-2xl text-[0.98rem]">{STAGES[active].d}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 6. Цифры ---------- */
function Economy() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <section className="relative bg-white grid-light section-pad overflow-hidden">
      <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-8">05</div>
      <div className="wrap relative z-10">
        <SectionHead code="05 / Цифры" title={<>Прозрачная <span className="text-moss">экономика</span></>} />
        <div className="grid lg:grid-cols-[1fr_0.75fr] gap-10 mt-12 items-end">
          <div className="grid md:grid-cols-2 gap-6">
            <Reveal className="card-lift rounded-[6px] border-2 border-moss bg-white p-7 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Ежемесячный фикс</p>
              <p className="font-display font-bold text-4xl md:text-5xl mt-3 tnum">
                10 000 <span className="text-xl md:text-2xl text-ink/55">BYN/мес</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                Команда из 5-10 специалистов. Без доплат за «каждый баннер отдельно».
              </p>
            </Reveal>
            <Reveal delay={120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">Сравнение со штатом</p>
              <p className="font-display font-bold text-4xl md:text-5xl mt-3 tnum text-ink/45">
                20-30 <span className="text-xl md:text-2xl">тыс. BYN</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">
                Минимум — стоимость найма каждого специалиста в штат. Плюс налоги, отпуска, больничные, управление.
              </p>
            </Reveal>
            <Reveal delay={180} className="md:col-span-2 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
              <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="search" size={24} /></span>
              <p className="text-[0.95rem] leading-relaxed font-medium flex-1">
                <strong>Экспресс-аудит: 1 000 – 5 000 BYN.</strong> Если начинаем работать, сумма уходит в счёт первого месяца. Вы
                видите реальные дыры в бюджете и ничем не рискуете.
              </p>
              <Link to="/audit" className="btn-outline shrink-0 !py-3 !px-5 !text-sm">Про аудит</Link>
            </Reveal>
          </div>
          {/* визуальное сравнение */}
          <Reveal delay={150} className="hidden lg:block">
            <div ref={ref} className="rounded-[6px] border border-ink/12 bg-white p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">Расход на маркетинг, BYN/мес</p>
              <div className="mt-6 flex items-end gap-8 h-56">
                <div className="flex-1 flex flex-col items-center gap-3">
                  <span className="font-display font-bold text-moss tnum">10 000</span>
                  <div
                    className={`w-full max-w-[110px] bg-moss rounded-t-[4px] ${inView ? "bar-grow" : ""}`}
                    style={{ height: inView ? "42%" : "0%", transition: "height 1s cubic-bezier(0.22,0.61,0.2,1) 0.2s" }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50 text-center">Gruzer &amp; Ko</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-3">
                  <span className="font-display font-bold text-ink/40 tnum">20-30 тыс.</span>
                  <div
                    className={`w-full max-w-[110px] bg-olive rounded-t-[4px] ${inView ? "bar-grow" : ""}`}
                    style={{ height: inView ? "100%" : "0%", transition: "height 1s cubic-bezier(0.22,0.61,0.2,1) 0.35s" }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50 text-center">Свой штат</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. Что внутри ---------- */
function Modules() {
  return (
    <section className="bg-white section-pad border-t border-ink/8">
      <div className="wrap">
        <SectionHead
          code="06 / Состав системы"
          title={<>Четыре модуля <span className="text-moss">одной системы</span></>}
          sub="Из перечня услуг в реальный продукт входит то, что нужно конкретному клиенту. Не всё сразу."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {MODULES.map((m, i) => (
            <Reveal key={m.t} delay={i * 100} className="card-lift rounded-[6px] border border-olive bg-white p-6 md:p-7 hover:border-moss flex flex-col">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center"><Icon name={m.icon} size={22} /></span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40 border border-ink/12 rounded-[3px] px-2 py-1 tnum">
                  {m.items.length} услуг
                </span>
              </div>
              <h3 className="display-3 mt-5 text-[1.02rem]">{m.t}</h3>
              <ul className="mt-4 space-y-2.5 flex-1">
                {m.items.map((s) => (
                  <li key={s} className="flex gap-2.5 text-[13px] leading-relaxed text-ink/65">
                    <span className="text-moss mt-[7px] shrink-0"><Diamond size={5} /></span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Сравнение ---------- */
function Comparison() {
  const [modal, setModal] = useState(false);
  const [openRow, setOpenRow] = useState<number | null>(0);
  return (
    <section className="relative bg-white grid-light section-pad overflow-hidden">
      <div className="ghost-num text-[11rem] md:text-[17rem] -left-8 bottom-0">07</div>
      <div className="wrap relative z-10">
        <SectionHead code="07 / Сравнение" title={<>Чем мы <span className="text-moss">отличаемся</span></>} />

        {/* десктопная таблица */}
        <Reveal className="mt-12 hidden md:block">
          <table className="w-full border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th className="p-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45 font-medium w-[18%]">Критерий</th>
                <th className="p-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45 font-medium">Штатный маркетолог</th>
                <th className="p-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45 font-medium">Агентство</th>
                <th className="p-4 font-display font-bold text-white text-sm md:text-base bg-moss rounded-t-[6px]">Gruzer &amp; Ko</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((r, i) => (
                <tr key={r[0]} className="group">
                  <td className="p-4 font-semibold text-sm border-t border-ink/10">{r[0]}</td>
                  <td className="p-4 text-sm text-ink/55 border-t border-ink/10 group-hover:bg-mist transition-colors duration-300">{r[1]}</td>
                  <td className="p-4 text-sm text-ink/55 border-t border-ink/10 group-hover:bg-mist transition-colors duration-300">{r[2]}</td>
                  <td className="p-4 text-sm font-semibold text-white bg-moss border-t border-white/20 group-hover:bg-[#4d6f13] transition-colors duration-300">
                    {i === COMPARE_ROWS.length - 1 ? <span className="block rounded-b-[6px]">{r[3]}</span> : r[3]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6">
            <button onClick={() => setModal(true)} className="btn-outline cursor-pointer">
              Открыть сравнительную таблицу <Icon name="arrow-right" size={18} />
            </button>
          </div>
        </Reveal>

        {/* мобильный аккордеон */}
        <Reveal className="mt-10 md:hidden">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45 mb-3">Таблица сворачивается в аккордеон</p>
          <div className="space-y-3">
            {COMPARE_ROWS.map((r, i) => (
              <div key={r[0]} className={`rounded-[4px] border ${openRow === i ? "border-moss bg-white" : "border-ink/12 bg-white"}`}>
                <button onClick={() => setOpenRow(openRow === i ? null : i)} className="w-full flex items-center justify-between px-4 py-4 cursor-pointer" aria-expanded={openRow === i}>
                  <span className="display-3 text-[0.95rem]">{r[0]}</span>
                  <span className={`text-moss acc-arrow ${openRow === i ? "open" : ""}`}><Icon name="arrow-down" size={18} /></span>
                </button>
                <div className={`acc-body ${openRow === i ? "open" : ""}`}>
                  <div>
                    <div className="px-4 pb-5 space-y-3 text-sm">
                      <p className="text-ink/55"><strong className="text-ink/70">Штатный маркетолог:</strong> {r[1]}</p>
                      <p className="text-ink/55"><strong className="text-ink/70">Агентство:</strong> {r[2]}</p>
                      <p className="font-semibold text-moss bg-moss/10 rounded-[3px] px-3 py-2">Gruzer &amp; Ko: {r[3]}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setModal(true)} className="btn-outline w-full mt-6 cursor-pointer">
            Открыть сравнительную таблицу <Icon name="arrow-right" size={18} />
          </button>
        </Reveal>

        <Modal open={modal} onClose={() => setModal(false)} title="Сравнительная таблица: штат · агентство · Gruzer & Ko">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-separate border-spacing-0">
              <thead>
                <tr>
                  <th className="p-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45 font-medium">Критерий</th>
                  <th className="p-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45 font-medium">Штатный маркетолог</th>
                  <th className="p-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45 font-medium">Агентство</th>
                  <th className="p-3.5 font-display font-bold text-white text-sm bg-moss rounded-t-[4px]">Gruzer &amp; Ko</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((r, i) => (
                  <tr key={r[0]}>
                    <td className="p-3.5 font-semibold text-sm border-t border-ink/10">{r[0]}</td>
                    <td className="p-3.5 text-sm text-ink/55 border-t border-ink/10">{r[1]}</td>
                    <td className="p-3.5 text-sm text-ink/55 border-t border-ink/10">{r[2]}</td>
                    <td className={`p-3.5 text-sm font-semibold text-white bg-moss border-t border-white/20 ${i === COMPARE_ROWS.length - 1 ? "rounded-b-[4px]" : ""}`}>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-ink/55 leading-relaxed">
            Фикс 10 000 BYN закрывает стратегию, команду и управление. Отдельно оплачиваются рекламный бюджет, сложный продакшн и
            лицензии — по предварительному согласованию.
          </p>
        </Modal>
      </div>
    </section>
  );
}

/* ---------- 9. Выкуп ---------- */
function Buyout() {
  return (
    <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
      <div className="ghost-num ghost-num-dark text-[11rem] md:text-[17rem] -right-6 top-6">08</div>
      <div className="wrap relative z-10">
        <SectionHead
          dark
          code="08 / Бонус: выкуп"
          title={<>А через год отдел может <span className="text-olive">стать вашим</span></>}
        />
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 mt-12">
          <div>
            <Reveal className="space-y-4 text-white/75 leading-relaxed text-[0.98rem] max-w-xl">
              <p>
                Мы строим отдел не на один месяц. Через год работы система отлажена, команда обучена, процессы задокументированы.
                Если захотите забрать отдел себе – передадим за разовую сумму <strong className="text-olive">100 000 BYN</strong>.
                Команда, процессы, автоматизация – всё остаётся у вас.
              </p>
              <p>Не захотите – ничего не меняется. Продолжаем работать, вы получаете результат.</p>
              <p>Это не обязанность. Это опция для тех, кто хочет владеть системой самостоятельно.</p>
            </Reveal>
            {/* таймлайн 12 месяцев */}
            <Reveal delay={150} className="mt-10 relative hidden md:block">
              <div className="absolute top-[5px] left-0 right-0 h-[2px] bg-olive/50" />
              <div className="flex justify-between">
                {BUYOUT_MONTHS.map((b, i) => (
                  <div key={b.m} className="relative w-[18%]">
                    <span className="absolute -top-[7px] left-0 w-4 h-4 rounded-full bg-moss border-[3px] border-ink pulse-dot" style={{ animationDelay: `${i * 300}ms` }} />
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-olive">{b.m}</p>
                    <p className="mt-1 text-xs md:text-[13px] text-white/80 leading-snug">{b.t}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={200} className="mt-8 md:hidden space-y-4">
              {BUYOUT_MONTHS.map((b) => (
                <p key={b.m} className="flex gap-4 items-baseline">
                  <span className="w-3 h-3 rounded-full bg-moss shrink-0 translate-y-[-1px]" />
                  <span className="text-sm text-white/80"><strong className="text-olive font-mono text-xs uppercase tracking-[0.12em] mr-2">{b.m}</strong>{b.t}</span>
                </p>
              ))}
            </Reveal>
          </div>
          <Reveal delay={180}>
            <div className="rounded-[6px] border border-olive/60 bg-white/[0.04] p-7 md:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-olive">Что передаётся при выкупе</p>
              <ul className="mt-6 space-y-4">
                {["Обученная команда, которая ведёт ваш проект", "Настроенные процессы в виде регламентов", "Автоматизация: CRM, аналитика, воронки", "Месяц сопровождения для плавного перехода"].map((x) => (
                  <li key={x} className="flex gap-3.5 text-sm leading-relaxed text-white/80">
                    <span className="text-moss shrink-0 mt-0.5"><Icon name="check" size={18} strokeWidth={2.4} /></span>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-white/12 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Разовая сумма</p>
                  <p className="font-display font-bold text-3xl md:text-4xl text-white mt-1 tnum">100 000 BYN</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-olive border border-olive/40 rounded-[3px] px-2.5 py-1.5 mb-1.5">
                  без скрытых условий
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. Основатель ---------- */
function Founder() {
  return (
    <section className="bg-white section-pad">
      <div className="wrap grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-start">
        <Reveal className="flex flex-col items-center gap-5">
          <FounderPhoto size={280} className="!w-[150px] !h-[150px] md:!w-[280px] md:!h-[280px]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/45">основатель · стратег</span>
        </Reveal>
        <div>
          <SectionHead code="09 / Основатель" title={<>Сергей <span className="text-moss">Грузер</span></>} sub="Основатель Gruzer&Ko. Стаж 15+ лет." />
          <Reveal delay={120}>
            <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-ink/75 max-w-2xl">
              <p>
                В маркетинге больше 15 лет. За это время рынок изменился до неузнаваемости. Но последнее изменение самое
                радикальное: нейросетки и хайп вытеснили классический маркетинг.
              </p>
              <p>
                Я приверженец классики: исследования, сегментация, позиционирование, ценообразование.{" "}
                <strong className="text-ink">Сначала думаем – потом делаем.</strong>
              </p>
            </div>
            <div className="mt-7 rounded-[6px] bg-olive text-ink p-6 md:p-8 max-w-2xl flex gap-5">
              <span className="font-display font-bold text-4xl shrink-0 tnum">5</span>
              <div>
                <p className="font-semibold">Почему не больше 5 клиентов одновременно</p>
                <p className="mt-2 text-[0.92rem] leading-relaxed">
                  Качество падает, если распыляться. Я лично веду стратегию и управление для каждого клиента. Поэтому работаю только
                  с теми, кому реально могу помочь.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 11. Принципы ---------- */
function Principles() {
  return (
    <section className="relative bg-white grid-light section-pad overflow-hidden">
      <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-8">10</div>
      <div className="wrap relative z-10">
        <SectionHead code="10 / Принципы" title={<>Что мы <span className="text-moss">НЕ делаем</span></>} />
        <div className="grid sm:grid-cols-2 gap-6 mt-12 max-w-4xl">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={i} delay={i * 90} className="card-lift rounded-[6px] border border-olive bg-white p-6 md:p-7 hover:border-moss">
              <div className="flex items-center gap-4">
                <span className="font-display font-bold text-moss text-2xl tnum">0{i + 1}</span>
                <span className="h-[2px] flex-1 bg-olive/60" />
                <span className="text-moss"><Icon name="cross" size={18} strokeWidth={2.6} /></span>
              </div>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/75">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 12. FAQ ---------- */
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-white section-pad border-t border-ink/8">
      <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
        <div>
          <SectionHead code="11 / FAQ" title={<>Частые <span className="text-moss">вопросы</span></>} />
          <Reveal delay={150}>
            <Link to="/faq" className="btn-outline mt-8">Все 20 вопросов <Icon name="arrow-right" size={18} /></Link>
          </Reveal>
        </div>
        <div className="space-y-3">
          {homeFaq.map((it, i) => (
            <Reveal key={i} delay={i * 60}>
              <AccItem q={it.q} a={it.a} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 13. Финальный CTA ---------- */
function FinalCta() {
  return (
    <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
      <div className="wrap relative z-10 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-start">
        <div>
          <SectionHead
            dark
            code="12 / Финальный шаг"
            title={<>Готовы <span className="text-olive">обсудить?</span></>}
            sub="Оставьте заявку на бесплатную диагностику. За 30 минут разберём вашу ситуацию и скажем, сможем ли помочь. А если через год захотите забрать отдел себе – передадим его вам. Но это потом. Сначала – результат."
          />
          <div className="grid sm:grid-cols-3 gap-4 mt-9">
            <Stat dark end={30} label="минут" sub="длится диагностика" format={false} />
            <Stat dark end={0} suffix=" BYN" label="стоимость" sub="бесплатно и без обязательств" format={false} />
            <Stat dark end={0} label="обязательств" sub="после созвона" format={false} />
          </div>
          <Reveal delay={150}>
            <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-olive">Бесплатно. 30 минут. Без обязательств.</p>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <div id="lead-form" className="scroll-mt-28">
            <LeadForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
