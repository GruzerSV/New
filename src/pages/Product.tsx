import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Diamond, Icon, IconName } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { AccItem, CtaLink, Reveal, SectionHead, usePageMeta } from "../components/ui";
import { productFaq } from "../data/faq";

const LAYERS: { n: string; icon: IconName; t: string; tag: string; d: string }[] = [
  {
    n: "Слой 1",
    icon: "compass",
    t: "Стратегия",
    tag: "ведёт лично Сергей Грузер",
    d: "Сергей Грузер ведёт стратегию лично. Определяет цели, выбирает каналы, расставляет приоритеты. Не передаёт это джуну.",
  },
  {
    n: "Слой 2",
    icon: "users",
    t: "Исполнение",
    tag: "проверенный пул специалистов",
    d: "Под каждую задачу выделяется конкретный специалист из пула Gruzer&Ko. Не наём с улицы – проверенные люди, которые уже работали в других проектах.",
  },
  {
    n: "Слой 3",
    icon: "layers",
    t: "Инфраструктура",
    tag: "строим под вас, остаётся у вас",
    d: "CRM, аналитика, дашборды, базы знаний. Строим под вас, остаётся у вас.",
  },
];

const TEAM: { icon: IconName; t: string; d: string }[] = [
  { icon: "compass", t: "Стратег (Сергей Грузер)", d: "Ведёт стратегию, еженедельно сверяет курс. Лично отвечает за результат." },
  { icon: "megaphone", t: "Маркетолог-проектировщик", d: "Воронки, гипотезы, позиционирование. Связывает стратегию с исполнением." },
  { icon: "bolt", t: "Трафик-специалист", d: "Контекст, таргет, SEO. Работает с ROI, а не с кликами." },
  { icon: "note", t: "Контент-блок", d: "Копирайтер, дизайнер, видеограф. Производит материалы под воронку." },
  { icon: "code", t: "IT-инженер", d: "Сайт, CRM, интеграции, калькуляторы. Делает систему работающей." },
  { icon: "chart", t: "Аналитик", d: "Отчёты, дашборды, поиск утечек. Превращает данные в решения." },
];

const STAGE_DETAILS: { t: string; term: string; points: string[] }[] = [
  {
    t: "Диагностика",
    term: "1-2 недели",
    points: ["Бесплатный созвон 30 минут", "Платный аудит с зачётом в первый месяц", "На выходе: карта утечек, гипотезы, план на год"],
  },
  {
    t: "Сборка",
    term: "2-4 недели",
    points: [
      "Подбор команды под задачу",
      "Погружение в продукт (коммуникации с отделом продаж, клиентами и другими специалистами компании)",
      "Настройка CRM и аналитики",
      "Запуск первых активностей",
    ],
  },
  {
    t: "Запуск и оптимизация",
    term: "месяцы 2-6",
    points: ["Первые гипотезы проверяются", "Ошибки фиксируются, рабочие связки масштабируются", "Еженедельные сверки, ежемесячный отчёт"],
  },
  {
    t: "Автоматизация",
    term: "месяцы 6-10",
    points: [
      "Связка CRM + сайт + аналитика + склад (при необходимости)",
      "AI-агенты закрывают типовые вопросы",
      "Воронка работает с минимальным участием людей",
    ],
  },
  {
    t: "Стабилизация",
    term: "месяцы 10-12",
    points: [
      "Система предсказуема",
      "Все процессы задокументированы",
      "Команда знает продукт лучше, чем новый штатный сотрудник через 2 года",
    ],
  },
];

const REPORTS = [
  {
    t: "Ежедневно",
    when: "со второго месяца",
    d: "Дашборд с ключевыми метриками. Лиды, стоимость лида, конверсия, ROI. Открыт 24/7. Первый месяц посвящён настройке системы, поэтому ежедневная отчётность начинается, когда все каналы и аналитика работают.",
    fmt: "Дашборд, доступ 24/7",
  },
  {
    t: "Еженедельно",
    when: "каждую неделю",
    d: "Созвон 30 минут. Что сделано, что запущено, что не сработало.",
    fmt: "Созвон 30 минут",
  },
  {
    t: "Ежемесячно",
    when: "раз в месяц",
    d: "Полный отчёт: расходы, результаты, гипотезы на следующий месяц, корректировки стратегии.",
    fmt: "Полный отчёт + встреча",
  },
  {
    t: "Ежеквартально",
    when: "раз в квартал",
    d: "Стратегическая сверка собственника вашей компании с основателем Gruzer&Ko. Сверяем курс с бизнес-целями. Меняем приоритеты, если рынок изменился.",
    fmt: "Сверка с основателем",
  },
];

const ARTIFACTS = [
  "Стратегический документ: позиционирование, сегменты, каналы",
  "CRM под ваши процессы с настроенными воронками",
  "База знаний по продукту и клиентам",
  "Шаблоны контента и рекламных кампаний",
  "Дашборды аналитики",
  "Команда, которая знает ваш продукт",
];

const IN_FIX = [
  "Стратегия и управление",
  "Работа всей команды в рамках согласованного объёма",
  "Настройка и ведение всех каналов",
  "Отчётность на всех уровнях",
  "Инфраструктура (CRM, аналитика, дашборды)",
];

const NOT_FIX = [
  "Рекламный бюджет (платите напрямую в Яндекс, Google, соцсети)",
  "Производство сложного контента (съёмка фильма, масштабная фотосессия)",
  "Покупка платных сервисов и лицензий",
  "Разовые проекты вне маркетинга (мобильное приложение, крупная IT-разработка, индивидуальная CRM-система)",
];

export default function Product() {
  usePageMeta(
    "Удалённый отдел маркетинга: как устроена система | Gruzer & Ko",
    "Продукт Gruzer & Ko: три слоя системы, команда 5-8 специалистов, пять этапов по месяцам, четыре уровня отчётности и механика выкупа отдела за 100 000 BYN."
  );
  const [report, setReport] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Продукт" }]}
        eyebrow="Ваш удалённый отдел маркетинга"
        title={["Как устроена система,", "которую мы строим"]}
        sub="Разбираем детали работы."
      >
        <CtaLink />
        <Link to="/audit" className="btn-outline-dark">Сначала аудит</Link>
      </PageHero>

      {/* быстрые факты */}
      <section className="bg-mist border-b border-olive/50">
        <div className="wrap py-5 flex flex-wrap gap-x-10 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-ink/65">
          <span><span className="text-moss font-bold">Фикс</span> 10 000 BYN/мес</span>
          <span><span className="text-moss font-bold">Команда</span> 5-10 специалистов</span>
          <span><span className="text-moss font-bold">Цикл</span> 12 месяцев</span>
          <span><span className="text-moss font-bold">Выкуп</span> 100 000 BYN</span>
          <span><span className="text-moss font-bold">Отчётность</span> 4 уровня</span>
        </div>
      </section>

      {/* три слоя */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-8">01</div>
        <div className="wrap relative z-10">
          <SectionHead
            code="01 / Устройство"
            title={<>Это не фрилансеры <span className="text-moss">на подряде</span></>}
            sub="Мы не собираем вам команду из случайных исполнителей на бирже. Отдел – это связанная система из людей, процессов и инструментов."
          />
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {LAYERS.map((l, i) => (
              <Reveal key={l.t} delay={i * 120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name={l.icon} size={24} /></span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">{l.n}</span>
                </div>
                <h3 className="display-3 mt-6">{l.t}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss mt-1.5">{l.tag}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 flex-1">{l.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* состав команды */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead
            code="02 / Команда"
            title={<>Кто именно работает <span className="text-moss">над вашим проектом</span></>}
            sub="Команда масштабируется под задачу. В ядро обычно входят 5-8 человек, но состав может меняться по ходу проекта."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {TEAM.map((r, i) => (
              <Reveal key={r.t} delay={i * 80} className="card-lift rounded-[6px] border border-ink/12 bg-white p-6 md:p-7 hover:border-moss">
                <div className="flex items-center gap-4">
                  <span className="w-11 h-11 rounded-[4px] border border-moss/40 text-moss flex items-center justify-center shrink-0"><Icon name={r.icon} size={22} /></span>
                  <h3 className="display-3 text-[1rem]">{r.t}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/65">{r.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150} className="mt-8 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="users" size={24} /></span>
            <p className="text-[0.95rem] leading-relaxed font-medium flex-1">
              Штатный маркетолог за 3000 BYN даёт вам одного человека, который умеет что-то одно. Мы даём команду из разных
              экспертов: каждый решает свою задачу. Суммарно это глубже и дешевле, чем нанимать всех по отдельности.
            </p>
          </Reveal>
        </div>
      </section>

      {/* пять этапов — вертикальный таймлайн */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div className="lg:sticky lg:top-32 self-start">
            <SectionHead
              code="03 / Этапы"
              title={<>Как строится система <span className="text-moss">по месяцам</span></>}
              sub="Полный цикл — 12 месяцев: от диагностики до стабилизации системы, которую можно выкупить."
            />
            <Reveal delay={150}>
              <div className="mt-8 rounded-[6px] bg-mist border border-olive p-6 max-w-md">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Ключевой момент</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  Первые гипотезы проверяются уже в месяцы 2-6: ошибки фиксируются, рабочие связки масштабируются.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="relative">
            <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-[2px] bg-olive" />
            <div className="space-y-8">
              {STAGE_DETAILS.map((s, i) => (
                <Reveal key={s.t} delay={i * 60} className="relative pl-10 md:pl-14">
                  <span className="absolute left-0 md:left-[2px] top-1.5 w-4 h-4 md:w-[14px] md:h-[14px] rounded-full bg-moss border-[3px] border-white shadow" />
                  <div className="card-lift rounded-[6px] border border-ink/12 bg-white p-6 md:p-7 hover:border-moss">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-display font-bold text-moss text-xl tnum">0{i + 1}</span>
                      <h3 className="display-3">{s.t}</h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45 ml-auto">{s.term}</span>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-3 text-sm leading-relaxed text-ink/70">
                          <span className="text-moss mt-[7px] shrink-0"><Diamond size={5} /></span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* отчётность */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[11rem] md:text-[17rem] -right-6 top-6">04</div>
        <div className="wrap relative z-10">
          <SectionHead
            dark
            code="04 / Отчётность"
            title={<>Что вы видите <span className="text-olive">и как часто</span></>}
            sub="Четыре уровня отчётности — от ежедневного дашборда до квартальной стратегической сверки с основателем."
          />
          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-2">
              {REPORTS.map((r, i) => (
                <button
                  key={r.t}
                  onClick={() => setReport(i)}
                  className={`px-4 py-3 rounded-[4px] font-semibold text-sm transition-all duration-300 cursor-pointer border ${
                    report === i ? "bg-moss text-white border-moss scale-[1.03]" : "bg-transparent text-white/70 border-white/20 hover:border-olive hover:text-olive"
                  }`}
                >
                  {r.t}
                </button>
              ))}
            </div>
            <div key={report} className="menu-item-in mt-6 rounded-[6px] border border-olive/50 bg-pine p-7 md:p-10 grid md:grid-cols-[1.15fr_0.85fr] gap-8">
              <div>
                <h3 className="display-2 text-white">{REPORTS[report].t}</h3>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-olive mt-2">{REPORTS[report].when}</p>
                <p className="mt-4 text-white/75 leading-relaxed max-w-xl">{REPORTS[report].d}</p>
              </div>
              <div className="rounded-[6px] bg-ink border border-white/12 p-6 self-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-olive">Формат</p>
                <p className="display-3 text-white mt-3">{REPORTS[report].fmt}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* что остаётся у вас */}
      <section className="bg-white section-pad">
        <div className="wrap grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionHead
              code="05 / Артефакты"
              title={<>Что остаётся у вас <span className="text-moss">в процессе работы</span></>}
            />
            <Reveal delay={120} className="mt-8 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex gap-4">
              <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="key" size={24} /></span>
              <p className="text-[0.95rem] leading-relaxed font-medium">
                Важно: всё это создаётся на вашей инфраструктуре. Не на нашей. Если завтра вы решите уйти – ничего не потеряете.
              </p>
            </Reveal>
          </div>
          <Reveal delay={140} className="rounded-[6px] border border-ink/12 bg-white p-7 md:p-9">
            <ul className="space-y-4">
              {ARTIFACTS.map((a) => (
                <li key={a} className="flex gap-3.5 text-[0.95rem] leading-relaxed text-ink/75">
                  <Icon name="check" size={18} className="text-moss shrink-0 mt-1" />
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* механика выкупа */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap">
          <SectionHead
            code="06 / Выкуп"
            title={<>Как через год отдел <span className="text-moss">становится вашим</span></>}
            sub="Выкуп – опция, не обязательство. Но если решите забрать систему себе, процедура прозрачная."
          />
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Reveal className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss">
              <span className="w-12 h-12 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center"><Icon name="key" size={24} /></span>
              <h3 className="display-3 mt-5">Что вы получаете</h3>
              <ul className="mt-4 space-y-2.5">
                {["Всю команду, работающую над проектом", "Все процессы в виде регламентов", "Инфраструктуру: CRM, аналитику, базы", "Месяц сопровождения для плавного перехода"].map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm leading-relaxed text-ink/65">
                    <span className="text-moss mt-[7px] shrink-0"><Diamond size={5} /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="card-lift rounded-[6px] border-2 border-moss bg-white p-7 md:p-8">
              <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name="note" size={24} /></span>
              <h3 className="display-3 mt-5">Стоимость передачи</h3>
              <p className="font-display font-bold text-3xl md:text-4xl mt-4 tnum">100 000 BYN</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss mt-1">разово</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">Без скрытых условий и дополнительных платежей.</p>
            </Reveal>
            <Reveal delay={240} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss">
              <span className="w-12 h-12 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center"><Icon name="shield" size={24} /></span>
              <h3 className="display-3 mt-5">Если не выкупаете</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                Продолжаем работать. Ничего не меняется. Никаких штрафов и ультиматумов.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* что входит в фикс */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -left-8 bottom-0">07</div>
        <div className="wrap relative z-10">
          <SectionHead code="07 / Фикс" title={<>Границы <span className="text-moss">продукта</span></>} />
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <Reveal className="rounded-[6px] border-2 border-moss bg-white p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name="check" size={20} strokeWidth={2.6} /></span>
                <h3 className="display-3">Входит в 10 000 BYN</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {IN_FIX.map((x) => (
                  <li key={x} className="flex gap-3 text-sm leading-relaxed text-ink/75">
                    <span className="text-moss mt-[7px] shrink-0"><Diamond size={5} /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="rounded-[6px] border border-ink/12 bg-mist p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-[4px] bg-ink text-olive flex items-center justify-center"><Icon name="cross" size={20} strokeWidth={2.6} /></span>
                <h3 className="display-3">Оплачивается отдельно</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {NOT_FIX.map((x) => (
                  <li key={x} className="flex gap-3 text-sm leading-relaxed text-ink/60">
                    <span className="text-ink/30 mt-[7px] shrink-0"><Diamond size={5} /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={150} className="mt-6 rounded-[6px] bg-olive text-ink p-6 md:p-8 text-[0.95rem] leading-relaxed font-medium flex gap-4">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="note" size={24} /></span>
            <p>Все доп. расходы согласуются заранее. Никаких сюрпризов в конце месяца.</p>
          </Reveal>
        </div>
      </section>

      {/* продуктовый FAQ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div>
            <SectionHead
              code="08 / FAQ"
              title={<>Вопросы, которые не попали <span className="text-moss">на главную</span></>}
            />
            <Reveal delay={150}>
              <Link to="/faq" className="btn-outline mt-8">Все 20 вопросов <Icon name="arrow-right" size={18} /></Link>
            </Reveal>
          </div>
          <div className="space-y-3">
            {productFaq.map((it, i) => (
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
              code="09 / Следующий шаг"
              title={<>Следующий шаг – <span className="text-olive">диагностика</span></>}
              sub="30 минут, бесплатно, без обязательств. Разберём ваш случай конкретно и скажем, сможем ли помочь."
            />
            <Reveal delay={150}>
              <div className="mt-8 space-y-3">
                {["Бесплатный созвон 30 минут", "Честный ответ о потенциале системы", "0 обязательств после звонка"].map((x) => (
                  <p key={x} className="flex gap-3 text-sm text-white/75">
                    <Icon name="check" size={18} className="text-moss shrink-0 mt-0.5" /> {x}
                  </p>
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
