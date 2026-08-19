import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Diamond, Icon, IconName } from "../components/icons";
import { homeFaq } from "../data/faq";
import LeadForm from "../components/LeadForm";
import { AccItem, CtaLink, FounderPhoto, Marquee, Modal, Reveal, SectionHead, Stat, useInView, usePageMeta } from "../components/ui";

/* ---------- данные блоков ---------- */

const FIT = [
  "Выручка стабильно от 100 000 BYN/мес, штат 10-100 человек — есть что масштабировать",
  "Маркетинг «вроде работает», но рост упёрся в потолок: нет системы, только разрозненные каналы",
  "Устали управлять фрилансерами и агентствами: задачи делаются, а ответственности нет",
  "Готовы строить систему 12 месяцев, а не ждать «лиды к пятнице»",
  "Важно, чтобы знания, регламенты и аккаунты остались в компании, а не у подрядчика",
];

const NOFIT = [
  "Нужен «быстрый результат» без разбора продукта, маржи и воронки",
  "Бюджет на маркетинг меньше 3 000 BYN в месяц",
  "Ожидаете результат без участия собственника",
  "Ищете исполнителей отдельных задач, а не систему",
  "Компании меньше года или нет стабильной выручки",
];

const MODULES: { icon: IconName; title: string; count: number; items: string[] }[] = [
  {
    icon: "megaphone",
    title: "Маркетинг",
    count: 12,
    items: ["Стратегия и позиционирование", "Медиапланирование", "Контекстная реклама", "Таргетированная реклама", "SEO", "Контент и SMM", "Email-маркетинг", "Акции и спецпроекты"],
  },
  {
    icon: "code",
    title: "IT и автоматизация",
    count: 8,
    items: ["Сайт и посадочные страницы", "Внедрение и настройка CRM", "Интеграции и API", "Коллтрекинг и сквозная аналитика", "Чат-боты и сценарии", "Автоматизация отчётности"],
  },
  {
    icon: "chart",
    title: "Аналитика",
    count: 6,
    items: ["Сквозная аналитика «источник → сделка»", "Юнит-экономика", "Сегментация и портреты клиентов", "A/B-тесты", "Дашборды и отчётность", "План-факт по выручке"],
  },
  {
    icon: "pen",
    title: "Дизайн",
    count: 9,
    items: ["Брендбук и айдентика", "Упаковка рекламных кампаний", "Дизайн сайта и лендингов", "Креативы для performance", "Презентации и коммерческие предложения", "Дизайн соцсетей"],
  },
];

const CMP_SHORT: { c: string; staff: string; agency: string; gk: string }[] = [
  { c: "Стоимость в месяц", staff: "20 000-30 000 BYN + налоги с ФОТ", agency: "от 5 000 BYN за одну услугу", gk: "Фикс 10 000 BYN за систему целиком" },
  { c: "Скорость запуска", staff: "4-6 месяцев найма и притирки", agency: "2-4 недели на отдельную услугу", gk: "90 дней до работающей системы" },
  { c: "Ответственность за результат", staff: "На собственнике", agency: "За свои задачи, не за выручку", gk: "На Gruzer & Ko: план-факт ежемесячно" },
  { c: "Знания остаются в компании", staff: "Да, пока человек не уволился", agency: "Нет — уходят с подрядчиком", gk: "Да: регламенты и база знаний с 1-го дня" },
  { c: "Масштабирование и сокращение", staff: "Болезненно: найм / увольнение", agency: "Только пересмотр договора", gk: "Гибко, по этапам развития системы" },
];

const CMP_FULL: string[][] = [
  ["Стоимость в месяц", "20 000-30 000 BYN", "от 5 000 BYN за услугу", "Фикс 10 000 BYN"],
  ["Налоги с ФОТ и найм", "~34% сверх зарплат + время на найм", "Нет, но и системы нет", "Включены в фикс"],
  ["Скорость запуска", "4-6 месяцев", "2-4 недели на услугу", "90 дней до системы"],
  ["Стратегия", "Если наняли сильного директора", "Редко и за отдельные деньги", "Входит в фикс"],
  ["Ответственность за результат", "На собственнике", "За выполненные задачи", "План-факт по выручке"],
  ["Команда", "6 человек = 6 зарплат", "Узкие специалисты по услугам", "6 ролей внутри команды"],
  ["Отчётность", "Как договоритесь", "По форме агентства", "4 уровня: неделя / месяц / квартал / год"],
  ["Знания в компании", "Уходят с сотрудниками", "Уходят с подрядчиком", "Регламенты и база знаний — ваши"],
  ["Масштабирование", "Новый найм, месяцы", "Новый договор", "По этапам, внутри модели"],
  ["Расставание", "Увольнения и потеря знаний", "Потеря наработок", "Всё остаётся у вас + право выкупа"],
];

const STAGES = [
  { n: "01", t: "Диагностика", term: "Неделя 1", d: "Погружаемся в бизнес: продукт, маржа, клиенты, текущая воронка и цифры. Смотрим, где теряются деньги и где лежит рост.", out: "Диагноз и план на 90 дней" },
  { n: "02", t: "Сборка", term: "Недели 2-4", d: "Собираем команду под задачу, утверждаем стратегию, запускаем ключевые каналы, настраиваем CRM, коллтрекинг и аналитику.", out: "Каналы в работе, CRM ведёт лиды" },
  { n: "03", t: "Работа", term: "Месяцы 2-6", d: "Система работает в цикле «план — исполнение — анализ»: кампании, контент, обработка заявок. Еженедельные флэш-отчёты и план-факт.", out: "Первые измеримые результаты" },
  { n: "04", t: "Автоматизация", term: "Месяцы 6-9", d: "Всё, что стабильно работает, автоматизируем: сценарии, интеграции, дашборды, регламенты. Снижаем зависимость от «ручного управления».", out: "Процессы работают без героизма" },
  { n: "05", t: "Передача", term: "Месяцы 9-12", d: "Обучаем ваших сотрудников, передаём регламенты и базу знаний, готовим систему к выкупу. Вы решаете: выкупаете или остаётесь в аренде.", out: "Система готова к передаче вам" },
];

const BUYOUT_STEPS = [
  { t: "Месяцы 1-3", d: "Сборка и запуск системы" },
  { t: "Месяцы 4-6", d: "Стабилизация и рост показателей" },
  { t: "Месяцы 7-9", d: "Автоматизация процессов" },
  { t: "Месяцы 10-12", d: "Передача и выкуп системы" },
];

const HANDOVER: { icon: IconName; t: string }[] = [
  { icon: "doc", t: "Регламенты работы каждой роли" },
  { icon: "gear", t: "CRM с настроенными воронками и автоматизацией" },
  { icon: "shield", t: "База знаний и библиотека маркетинга" },
  { icon: "users", t: "Обученные специалисты — при желании остаются в вашем штате" },
  { icon: "chart", t: "Живые дашборды и отчётность" },
  { icon: "pen", t: "Брендбук, дизайн-макеты и все исходники" },
];

const PRINCIPLES = [
  { n: "01", t: "Ответственность за результат", d: "Отвечаем за план-факт по выручке, а не за «часы работы» и красивые отчёты. Каждый месяц — честный разбор цифр." },
  { n: "02", t: "Прозрачность", d: "Вы видите все цифры: еженедельные флэш-отчёты, живой дашборд, рекламные бюджеты с отчётом до рубля. Никаких «чёрных ящиков»." },
  { n: "03", t: "Система вместо героизма", d: "Строим процессы, которые работают без «звёзд» и авралов. Если всё держится на одном человеке — это не система, а риск." },
  { n: "04", t: "Знания остаются у вас", d: "Регламенты, база знаний, обученные люди и аккаунты — в компании с первого дня. Расстаться с нами легко по дизайну." },
];

/* ---------- страница ---------- */

export default function Home() {
  usePageMeta(
    "Аренда готового отдела маркетинга | Gruzer & Ko",
    "Маркетинговый инжиниринг: аренда готового отдела маркетинга с правом выкупа. Фикс 10 000 BYN/мес, система за 90 дней, выкуп за 12 месяцев."
  );

  const [stage, setStage] = useState(0);
  const [modal, setModal] = useState(false);
  const [cmpOpen, setCmpOpen] = useState<number | null>(null);
  const { ref: barsRef, inView: barsIn } = useInView<HTMLDivElement>(0.35);

  return (
    <>
      {/* 1. HERO */}
      <section className="relative bg-ink noise grid-dark overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[38vw] md:text-[24rem] -right-8 -bottom-24">G</div>
        <div className="wrap relative z-10 pt-14 md:pt-24 pb-16 md:pb-24">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-10 items-center">
            <div>
              <p className="eyebrow eyebrow-olive">Маркетинговый инжиниринг · Минск</p>
              <h1 className="display-1 text-white mt-6">
                <span className="lm"><span style={{ animationDelay: "60ms" }}>Готовый отдел маркетинга —</span></span>
                <span className="lm"><span style={{ animationDelay: "180ms" }}>в аренду, <span className="text-olive">с правом выкупа</span></span></span>
              </h1>
              <Reveal delay={260}>
                <p className="lead text-white/70 mt-6 max-w-xl">
                  Собираем систему маркетинга и продаж под ваш бизнес за 90 дней. Фикс 10&nbsp;000&nbsp;BYN в месяц — а через 12 месяцев
                  вы забираете систему себе. Или расстаёмся без штрафов.
                </p>
              </Reveal>
              <Reveal delay={340}>
                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                  <CtaLink />
                  <Link to="/audit" className="btn-outline-dark">
                    Начать с аудита
                  </Link>
                </div>
                <p className="font-mono text-xs md:text-[13px] text-olive tracking-[0.14em] uppercase mt-5">
                  Диагностика — 30 минут · 0 BYN · 0 обязательств
                </p>
              </Reveal>
            </div>
            <div className="grid gap-4">
              <Reveal delay={200}><Stat dark end={15} suffix="+" label="лет в маркетинге и продажах" sub="от полевых продаж до руководителя направления" /></Reveal>
              <Reveal delay={300}><Stat dark end={5} label="клиентов одновременно" sub="больше не берём — иначе теряется глубина" /></Reveal>
              <Reveal delay={400}><Stat dark end={1} label="точка ответственности" sub="один подрядчик отвечает за систему целиком" /></Reveal>
            </div>
          </div>
          <Reveal delay={500} className="hidden md:flex items-center gap-3 mt-16 text-white/35 font-mono text-[11px] uppercase tracking-[0.22em]">
            <span className="scroll-cue inline-flex text-olive"><Icon name="arrow-down" size={18} /></span> листайте — дальше устройство системы
          </Reveal>
        </div>
      </section>

      {/* 2. ФИЛЬТР АУДИТОРИИ */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -left-6 top-6">01</div>
        <div className="wrap relative z-10">
          <SectionHead code="01 / Фильтр" title={<>Сначала честно: <span className="text-moss">подходим ли мы друг другу</span></>} sub="Мы берём не больше 5 клиентов одновременно, поэтому фильтр жёсткий — он экономит время и вам, и нам." />
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <Reveal className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name="check" size={20} strokeWidth={2.6} /></span>
                <h3 className="display-3">Кому подходит</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {FIT.map((f, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-display font-bold text-olive text-sm mt-0.5 shrink-0 tnum">0{i + 1}</span>
                    <span className="text-[0.95rem] leading-relaxed text-ink/80">{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="card-lift rounded-[6px] border border-ink/12 bg-white p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-[4px] bg-ink text-olive flex items-center justify-center"><Icon name="cross" size={20} strokeWidth={2.6} /></span>
                <h3 className="display-3">Кому НЕ подходит</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {NOFIT.map((f, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-ink/30 mt-0.5 shrink-0"><Icon name="cross" size={18} /></span>
                    <span className="text-[0.95rem] leading-relaxed text-ink/60">{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. ПРОБЛЕМА */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead code="02 / Проблема" title={<>Два привычных пути — и оба <span className="text-moss">не решают задачу</span></>} />
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {[
              { t: "Свой отдел", d: "Директор по маркетингу, маркетолог, дизайнер, трафик-специалист — это 20 000-30 000 BYN в месяц с налогами. Плюс 4-6 месяцев найма и притирки. Дорого, долго, а все ошибки — на вас." },
              { t: "Агентство", d: "Делает задачи: кампании, SMM, сайт. Но не отвечает за результат целиком и не строит систему внутри вашей компании. Знания и процессы уходят вместе с подрядчиком." },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 120} className="card-lift rounded-[6px] border border-ink/12 bg-white p-7 md:p-9">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] bg-olive text-ink px-3 py-1.5 rounded-[3px]">не решает задачу</span>
                <h3 className="display-3 mt-5">{c.t}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{c.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200} className="mt-6 rounded-[6px] bg-moss text-white p-7 md:p-10 relative overflow-hidden">
            <div className="grid-dark absolute inset-0 opacity-60" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-olive">третий путь</span>
                <h3 className="display-3 text-white mt-3">Gruzer & Ko — аренда готового отдела</h3>
                <p className="mt-3 text-white/85 text-[0.98rem] leading-relaxed max-w-2xl">
                  Стратегия + исполнительная команда + управление за фикс 10 000 BYN в месяц. Через 12 месяцев система выкупается
                  и остаётся у вас — вместе со всеми знаниями, регламентами и аккаунтами.
                </p>
              </div>
              <CtaLink className="btn-outline-dark shrink-0 !border-olive !text-white hover:!bg-olive hover:!text-ink">Узнать, подходит ли вам</CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. РЕШЕНИЕ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap">
          <SectionHead code="03 / Решение" title={<>Что вы получаете <span className="text-moss">на самом деле</span></>} sub="Не «услуги по договору», а три слоя одной системы. Убрать любой из них — и система развалится." />
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: "compass" as IconName, t: "Стратег", d: "«Голова» системы. Диагностика, стратегия, юнит-экономика, медиаплан и квартальные планы. Уровень директора по маркетингу с 15+ годами практики — без его стоимости в ФОТ." },
              { icon: "users" as IconName, t: "Исполнительная команда", d: "«Руки» системы. Маркетолог, трафик, контент и SMM, дизайнер, аналитик-интегратор. Наняты, обучены и замотивированы нами — не ваша забота." },
              { icon: "target" as IconName, t: "Единая точка ответственности", d: "За результат всей системы отвечает один подрядчик. Не «трафик не дожал, а дизайнер уволился», а один честный разговор: план против факта." },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-[4px] border border-moss/40 text-moss flex items-center justify-center"><Icon name={c.icon} size={24} /></span>
                  <span className="font-display font-bold text-olive/70 text-2xl">0{i + 1}</span>
                </div>
                <h3 className="display-3 mt-6">{c.t}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{c.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. БЕГУЩАЯ СТРОКА: НАПРАВЛЕНИЯ */}
      <Marquee items={["Стратегия", "Performance-маркетинг", "Контент и SMM", "Аналитика", "Дизайн", "CRM и автоматизация", "Сайт и IT", "Email-маркетинг"]} duration={38} />

      {/* 6. ЭТАПЫ */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 bottom-0">04</div>
        <div className="wrap relative z-10">
          <SectionHead code="04 / Этапы" title={<>Пять этапов — от диагноза <span className="text-moss">до передачи системы</span></>} sub="12 месяцев — полный цикл сборки. Первые результаты появляются уже со второго месяца." />
          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Этапы работы">
              {STAGES.map((s, i) => (
                <button
                  key={s.n}
                  role="tab"
                  aria-selected={stage === i}
                  onClick={() => setStage(i)}
                  className={`px-4 md:px-5 py-3 rounded-[4px] font-semibold text-sm transition-all duration-300 cursor-pointer border ${
                    stage === i ? "bg-moss text-white border-moss scale-[1.03]" : "bg-white text-ink/70 border-ink/15 hover:border-moss hover:text-moss"
                  }`}
                >
                  <span className="font-mono text-[11px] mr-2 opacity-70">{s.n}</span>
                  {s.t}
                </button>
              ))}
            </div>
            <div key={stage} className="menu-item-in mt-6 rounded-[6px] border border-ink/12 bg-white p-7 md:p-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display font-bold text-moss text-4xl md:text-5xl tnum">{STAGES[stage].n}</span>
                  <div>
                    <h3 className="display-2">{STAGES[stage].t}</h3>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-moss mt-1.5">{STAGES[stage].term}</p>
                  </div>
                </div>
                <p className="mt-5 leading-relaxed text-ink/75 max-w-xl">{STAGES[stage].d}</p>
              </div>
              <div className="rounded-[6px] bg-mist border border-olive p-6 md:p-7 self-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Результат этапа</p>
                <p className="display-3 mt-3">{STAGES[stage].out}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. ЦИФРЫ */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead code="05 / Цифры" title={<>Сколько это стоит <span className="text-moss">на самом деле</span></>} sub="Сравните фикс Gruzer & Ko со стоимостью аналогичного штатного отдела — с налогами и сроками запуска." />
          <div className="grid lg:grid-cols-[1fr_1fr_0.9fr] gap-6 mt-12 items-stretch">
            <Reveal className="card-lift rounded-[6px] border-2 border-moss bg-white p-7 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Фикс Gruzer &amp; Ko</p>
              <p className="font-display font-bold text-4xl md:text-5xl mt-4 tnum">
                10 000 <span className="text-lg md:text-xl font-semibold text-ink/50">BYN/мес</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-ink/75">
                {["Стратегия, команда, управление — всё включено", "Без налогов с ФОТ и затрат на найм", "Без увольнений и выходных пособий", "Право выкупа системы через 12 месяцев"].map((x) => (
                  <li key={x} className="flex gap-2.5"><Icon name="check" size={16} className="text-moss shrink-0 mt-0.5" />{x}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="card-lift rounded-[6px] border border-olive bg-mist p-7 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">Штатный отдел</p>
              <p className="font-display font-bold text-4xl md:text-5xl mt-4 tnum text-ink/70">
                20-30 тыс. <span className="text-lg md:text-xl font-semibold text-ink/45">BYN/мес</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-ink/60">
                {["Директор по маркетингу + 4-5 специалистов", "Налоги с ФОТ ≈ +34% сверху", "4-6 месяцев, пока отдел начнёт давать результат", "Ошибки найма и увольнения — за ваш счёт"].map((x) => (
                  <li key={x} className="flex gap-2.5"><Icon name="cross" size={16} className="text-ink/35 shrink-0 mt-0.5" />{x}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={220} className="rounded-[6px] bg-ink p-7 md:p-8 flex flex-col justify-end relative overflow-hidden noise">
              <div ref={barsRef} className="flex items-end justify-center gap-6 h-40 md:h-44 relative z-10">
                {[
                  { h: 34, label: "Gruzer & Ko", val: "10 000", cls: "bg-moss" },
                  { h: 66, label: "Штат: мин.", val: "20 000", cls: "bg-olive" },
                  { h: 100, label: "Штат: макс.", val: "30 000", cls: "bg-olive/60" },
                ].map((b, i) => (
                  <div key={b.label} className="flex flex-col items-center gap-2 w-16 md:w-20">
                    <span className="font-mono text-[10px] text-white/70 tnum">{b.val}</span>
                    <div className={`w-full rounded-t-[3px] ${b.cls} ${barsIn ? "bar-grow" : ""}`} style={{ height: `${b.h}%`, animationDelay: `${i * 150}ms` }} />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-white/50 text-center leading-tight">{b.label}</span>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-olive/70 mt-4 text-center relative z-10">BYN в месяц, на содержание системы</p>
            </Reveal>
          </div>
          <Reveal delay={150} className="mt-6 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="search" size={24} /></span>
            <p className="flex-1 text-[0.98rem] md:text-[1.05rem] font-medium leading-relaxed">
              Начать можно с <Link to="/audit" className="underline decoration-2 underline-offset-4 hover:text-moss transition-colors duration-300 font-bold">экспресс-аудита за 1 500 BYN</Link> —
              диагноз воронки и план на 90 дней за неделю. Стоимость полностью зачитывается в первый месяц работы отдела.
            </p>
            <Link to="/audit" className="btn-cta shrink-0 !bg-ink hover:!bg-moss !py-3.5">Подробнее об аудите</Link>
          </Reveal>
        </div>
      </section>

      {/* 8. ЧТО ВНУТРИ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap">
          <SectionHead code="06 / Состав" title={<>Что внутри системы: <span className="text-moss">4 модуля, 35+ услуг</span></>} sub="Модули не продаются по отдельности — они спроектированы работать вместе. Именно связность даёт результат." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {MODULES.map((m, i) => (
              <Reveal key={m.title} delay={i * 100} className="card-lift rounded-[6px] border border-olive bg-white p-6 md:p-7 hover:border-moss flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center"><Icon name={m.icon} size={24} /></span>
                  <span className="font-mono text-[11px] text-moss border border-moss/40 rounded-[3px] px-2 py-1 tnum">{m.count} услуг</span>
                </div>
                <h3 className="display-3 mt-5">{m.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-ink/65 flex-1">
                  {m.items.map((s) => (
                    <li key={s} className="flex gap-2"><span className="text-moss mt-[7px]"><Diamond size={5} /></span>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. СРАВНЕНИЕ */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -left-8 top-10">07</div>
        <div className="wrap relative z-10">
          <SectionHead code="07 / Сравнение" title={<>Штат, агентство <span className="text-moss">или Gruzer &amp; Ko</span></>} sub="Пять ключевых критериев — коротко. Полная версия на 10 критериев открывается в сравнительной таблице." />
          {/* десктоп-таблица */}
          <Reveal className="mt-12 hidden md:block overflow-hidden rounded-[6px] border border-ink/12">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-ink text-white">
                  <th className="px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-olive font-medium">Критерий</th>
                  <th className="px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] font-medium text-white/70">Штатный отдел</th>
                  <th className="px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] font-medium text-white/70">Агентство</th>
                  <th className="px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] font-medium text-moss" style={{ color: "#c6d166" }}>Gruzer &amp; Ko</th>
                </tr>
              </thead>
              <tbody>
                {CMP_SHORT.map((r, i) => (
                  <tr key={r.c} className={`${i % 2 ? "bg-mist/60" : "bg-white"} transition-colors duration-300 hover:bg-olive/20`}>
                    <td className="px-6 py-4 font-semibold text-sm">{r.c}</td>
                    <td className="px-6 py-4 text-sm text-ink/65">{r.staff}</td>
                    <td className="px-6 py-4 text-sm text-ink/65">{r.agency}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-moss bg-moss/[0.07] border-l-2 border-moss">{r.gk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          {/* мобильная версия — аккордеон */}
          <div className="md:hidden mt-10 space-y-3">
            {CMP_SHORT.map((r, i) => (
              <AccItem
                key={r.c}
                q={r.c}
                index={i}
                open={cmpOpen === i}
                onToggle={() => setCmpOpen(cmpOpen === i ? null : i)}
                a={
                  <div className="space-y-3">
                    {[
                      ["Штатный отдел", r.staff, false],
                      ["Агентство", r.agency, false],
                      ["Gruzer & Ko", r.gk, true],
                    ].map(([t, v, hi]) => (
                      <div key={t as string} className={`rounded-[4px] p-3.5 ${hi ? "bg-moss text-white" : "bg-mist text-ink/75"}`}>
                        <p className={`font-mono text-[10px] uppercase tracking-[0.16em] ${hi ? "text-olive" : "text-ink/45"}`}>{t}</p>
                        <p className="mt-1 text-sm font-medium">{v}</p>
                      </div>
                    ))}
                  </div>
                }
              />
            ))}
          </div>
          <Reveal className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => setModal(true)} className="btn-outline cursor-pointer">
              Открыть сравнительную таблицу <Icon name="arrow-right" size={18} />
            </button>
            <CtaLink className="btn-cta" />
          </Reveal>
        </div>
      </section>

      {/* 10. БОНУС: ВЫКУП */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[12rem] md:text-[19rem] -right-8 -top-10">12</div>
        <div className="wrap relative z-10">
          <SectionHead dark code="08 / Бонус" title={<>Через 12 месяцев система — <span className="text-olive">ваша</span></>} sub="Выкуп — не «продление подписки», а передача работающей машины маркетинга в вашу собственность." />
          {/* таймлайн 12 месяцев */}
          <Reveal className="mt-14">
            <div className="relative">
              <div className="hidden md:block absolute left-0 right-0 top-[7px] h-[2px] bg-olive/50" />
              <div className="grid md:grid-cols-4 gap-8 md:gap-6">
                {BUYOUT_STEPS.map((s, i) => (
                  <div key={s.t} className="relative md:pt-8 flex md:block gap-5">
                    <span className="md:absolute md:top-0 md:left-0 mt-1 w-4 h-4 rounded-full bg-moss border-2 border-ink shrink-0 pulse-dot" style={{ animationDelay: `${i * 300}ms` }} />
                    <div className="hidden md:block absolute left-0 top-[7px] h-[2px] bg-moss" style={{ width: `${(i + 1) * 25}%` }} />
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-olive">{s.t}</p>
                      <p className="mt-2 text-white/85 font-medium">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 mt-14">
            <Reveal>
              <h3 className="display-3 text-white">Что передаётся при выкупе</h3>
              <ul className="mt-6 grid sm:grid-cols-2 gap-4">
                {HANDOVER.map((h) => (
                  <li key={h.t} className="flex gap-3.5 items-start rounded-[4px] border border-white/12 bg-white/[0.04] p-4">
                    <span className="text-moss shrink-0 mt-0.5"><Icon name={h.icon} size={22} /></span>
                    <span className="text-sm text-white/80 leading-relaxed">{h.t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={150} className="rounded-[6px] border border-olive/50 bg-pine p-7 md:p-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-olive">Условия выкупа</p>
              <ul className="mt-5 space-y-4">
                {[
                  ["Стоимость фиксируется в договоре в первый месяц", "и не меняется в процессе — независимо от результатов."],
                  ["Оплата — разово или тремя траншами", "как удобнее вашему казначейству."],
                  ["После передачи — 3 месяца поддержки", "вопросы, донастройка, консультации — бесплатно."],
                  ["Не выкупаете — ничего не теряете", "продолжаете в формате аренды или плавно завершаете: всё созданное остаётся у вас."],
                ].map(([b, s]) => (
                  <li key={b} className="flex gap-3">
                    <Icon name="check" size={18} className="text-moss shrink-0 mt-1" />
                    <p className="text-sm text-white/80 leading-relaxed"><span className="font-semibold text-white">{b}</span> {s}</p>
                  </li>
                ))}
              </ul>
              <CtaLink className="btn-outline-dark mt-7" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. БЕГУЩАЯ СТРОКА: ЭТАПЫ */}
      <Marquee items={["Диагностика", "Сборка", "Работа", "Автоматизация", "Передача", "Выкуп системы"]} duration={32} />

      {/* 12. ОСНОВАТЕЛЬ */}
      <section className="bg-white section-pad">
        <div className="wrap grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-start">
          <Reveal className="flex lg:flex-col items-center gap-6">
            <FounderPhoto size={260} className="!w-[180px] !h-[180px] md:!w-[260px] md:!h-[260px]" />
          </Reveal>
          <div>
            <SectionHead code="09 / Основатель" title={<>Сергей Грузер: <span className="text-moss">«Я строю системы, а не отчёты»</span></>} />
            <Reveal delay={120}>
              <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-ink/75 max-w-2xl">
                <p>
                  15+ лет в маркетинге и продажах: от полевых продаж до руководителя направления. Строил отделы, запускал продукты,
                  работал и в агентской модели — и увидел её главный дефект: агентство отвечает за задачи, а за результат отвечает клиент.
                </p>
                <p>
                  Так появилась модель Gruzer &amp; Ko: <strong className="text-ink">аренда готового отдела маркетинга с правом выкупа</strong>.
                  Клиент получает систему и ответственность подрядчика — а подрядчик заинтересован в том, чтобы система
                  заработала без него: на выкупе репутация зарабатывается, а не теряется.
                </p>
              </div>
              <div className="mt-7 rounded-[6px] bg-olive text-ink p-6 md:p-7 max-w-2xl flex gap-4">
                <span className="font-display font-bold text-3xl md:text-4xl shrink-0 tnum">5</span>
                <p className="text-[0.95rem] leading-relaxed font-medium">
                  клиентов одновременно — не больше. Иначе теряется глубина погружения, а без глубины система не собирается.
                  Это ограничение зафиксировано в модели работы, а не в обещаниях.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 13. ПРИНЦИПЫ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap">
          <SectionHead code="10 / Принципы" title={<>Четыре правила, которые <span className="text-moss">не обсуждаются</span></>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 100} className="card-lift rounded-[6px] border border-ink/12 bg-white p-6 md:p-7 hover:border-moss">
                <span className="font-display font-bold text-moss text-3xl tnum">{p.n}</span>
                <h3 className="display-3 mt-4">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div>
            <SectionHead code="11 / FAQ" title={<>Вопросы, которые задают <span className="text-moss">до подписания</span></>} sub="Коротко — здесь. Полный разбор по пяти темам — на странице FAQ." />
            <Reveal delay={150}>
              <Link to="/faq" className="btn-outline mt-8">
                Все вопросы и ответы <Icon name="arrow-right" size={18} />
              </Link>
            </Reveal>
          </div>
          <HomeFaq />
        </div>
      </section>

      {/* ФИНАЛЬНЫЙ CTA */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="wrap relative z-10">
          <div className="grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-start">
            <div>
              <SectionHead dark code="12 / Следующий шаг" title={<>Начнём с диагностики — <span className="text-olive">30 минут и без обязательств</span></>} sub="Разберём вашу воронку и цифры, честно скажем, есть ли потенциал для системы — и что делать дальше, с нами или без нас." />
              <div className="grid sm:grid-cols-3 gap-4 mt-9">
                <Stat dark end={30} label="минут" sub="длится диагностический разговор" format />
                <Stat dark end={0} label="BYN" sub="стоит диагностика" />
                <Stat dark end={0} label="обязательств" sub="решение остаётся за вами" />
              </div>
            </div>
            <Reveal delay={150}>
              <div id="lead-form" className="scroll-mt-28">
                <LeadForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* модальное окно сравнения */}
      <Modal open={modal} onClose={() => setModal(false)} title="Сравнительная таблица: штат / агентство / Gruzer & Ko">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr>
                <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50 border-b-2 border-ink">Критерий</th>
                <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50 border-b-2 border-ink">Штатный отдел</th>
                <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50 border-b-2 border-ink">Агентство</th>
                <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-moss border-b-2 border-moss">Gruzer &amp; Ko</th>
              </tr>
            </thead>
            <tbody>
              {CMP_FULL.map((r) => (
                <tr key={r[0]} className="align-top hover:bg-mist/70 transition-colors duration-300">
                  <td className="px-4 py-3.5 text-sm font-semibold border-b border-ink/8">{r[0]}</td>
                  <td className="px-4 py-3.5 text-sm text-ink/65 border-b border-ink/8">{r[1]}</td>
                  <td className="px-4 py-3.5 text-sm text-ink/65 border-b border-ink/8">{r[2]}</td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-moss bg-moss/[0.06] border-b border-ink/8">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-ink/55">
          Цифры по штатному отделу — медиана по Минску для команды из 5-6 человек с налогами. Хотите пример под свою компанию —{" "}
          <button className="text-moss font-semibold underline underline-offset-4 cursor-pointer" onClick={() => { setModal(false); document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" }); }}>
            оставьте заявку
          </button>.
        </p>
      </Modal>
    </>
  );
}

function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Reveal className="space-y-3">
      {homeFaq.map((it, i) => (
        <AccItem key={i} q={it.q} a={it.a} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </Reveal>
  );
}
