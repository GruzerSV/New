import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Diamond, Icon, IconName } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { AccItem, CtaLink, Reveal, SectionHead, Stat, usePageMeta } from "../components/ui";
import { productFaq } from "../data/faq";

const LAYERS = [
  { n: "Слой 1", icon: "compass" as IconName, t: "Стратегия", tag: "мозг системы", d: "Диагностика, стратегия, юнит-экономика, медиапланы и квартальные планы роста. Решения уровня директора по маркетингу — без его стоимости в ФОТ.", who: "Ответственность: стратег Gruzer & Ko" },
  { n: "Слой 2", icon: "users" as IconName, t: "Исполнение", tag: "руки системы", d: "Каналы трафика, контент и SMM, дизайн, CRM и интеграции. Команда из 6 ролей работает по единому плану, а не по разрозненным ТЗ.", who: "Ответственность: лиды направлений" },
  { n: "Слой 3", icon: "target" as IconName, t: "Управление", tag: "нервная система", d: "Отчётность четырёх уровней, план-факт, еженедельные встречи, регламенты. Система управляется цифрами, а не настроениями.", who: "Ответственность: Gruzer & Ko целиком" },
];

const TEAM = [
  { icon: "compass" as IconName, t: "Стратег", d: "Руководитель отдела. Стратегия, юнит-экономика, приоритеты, ключевые решения и план-факт." },
  { icon: "megaphone" as IconName, t: "Маркетолог", d: "Каналы, кампании, акции и спецпроекты. Превращает стратегию в работающий план на неделю." },
  { icon: "bolt" as IconName, t: "Специалист по трафику", d: "Контекст, таргет, медиабаинг. Ведёт рекламные бюджеты с отчётом до рубля." },
  { icon: "doc" as IconName, t: "Контент и SMM", d: "Тексты, соцсети, прогрев и комьюнити. Контент отвечает на вопросы клиентов на каждом этапе воронки." },
  { icon: "pen" as IconName, t: "Дизайнер", d: "Бренд, креативы, упаковка кампаний, сайт и посадочные. Дизайн работает на конверсию, а не «на красоту»." },
  { icon: "chart" as IconName, t: "Аналитик-интегратор", d: "Сквозная аналитика, CRM, дашборды, автоматизация. Все решения — на живых цифрах." },
];

const STAGE_DETAILS = [
  { t: "Диагностика", term: "Неделя 1", d: "Интервью с собственником и отделом продаж, разбор цифр и воронки, аудит каналов и активов. Формируем честную картину: где теряются деньги и где лежит рост.", arts: ["Диагноз системы", "План на 90 дней", "Черновик медиаплана"] },
  { t: "Сборка", term: "Недели 2-4", d: "Собираем команду под задачу, утверждаем стратегию и медиаплан, запускаем ключевые каналы, настраиваем CRM, коллтрекинг и аналитику.", arts: ["Каналы в работе", "CRM ведёт лиды", "План работ и дашборд"] },
  { t: "Работа", term: "Месяцы 2-6", d: "Система живёт в цикле «план — исполнение — анализ»: кампании, контент, обработка заявок, еженедельные флэш-отчёты и ежемесячный план-факт.", arts: ["Ежемесячные отчёты", "Живой дашборд", "База знаний пополняется"] },
  { t: "Автоматизация", term: "Месяцы 6-9", d: "Стабильно работающие связки автоматизируем: сценарии в CRM, интеграции, автоотчёты. Пишем регламенты на каждый процесс — система перестаёт зависеть от «ручного управления».", arts: ["Регламенты процессов", "Автоматические отчёты", "Сценарии и интеграции"] },
  { t: "Передача", term: "Месяцы 9-12", d: "Обучаем ваших сотрудников, передаём регламенты, базу знаний и активы по акту. Готовим систему к выкупу — или к продолжению работы в аренде, решать вам.", arts: ["Акт передачи", "Обученные сотрудники", "Система готова к выкупу"] },
];

const REPORTS = [
  { t: "Еженедельный флэш", when: "Каждый понедельник", d: "Что сделано, ключевые цифры недели, фокус следующей недели. Одна страница — без воды.", fmt: "1 страница + чат" },
  { t: "Ежемесячный отчёт", when: "Раз в месяц, встреча с собственником", d: "План-факт по выручке и лидам, разбор каналов, бюджеты с точностью до рубля, выводы и решения на следующий месяц.", fmt: "Встреча 45 мин + документ" },
  { t: "Квартальный разбор", when: "Раз в квартал", d: "Ревизия стратегии: юнит-экономика, эффективность каналов, продуктовые гипотезы, план на следующий квартал.", fmt: "Стратегическая сессия 2-3 часа" },
  { t: "Годовая стратсессия", when: "Раз в год", d: "Итоги года, сценарии роста, бюджет и цели на следующий год. Фиксируем, куда движется система.", fmt: "Полный день с командой" },
];

const ARTIFACTS = [
  "Стратегия и план роста с юнит-экономикой",
  "Регламенты работы каждой роли и процесса",
  "База знаний: наработки, креативы, связки",
  "CRM с настроенными воронками и автоматизацией",
  "Дашборды и отчётность в вашем доступе",
  "Брендбук, дизайн-макеты и исходники",
  "Обученные специалисты — потенциально ваш штат",
  "Рекламные кабинеты и активы на вашем юрлице",
];

const BUYOUT_MECH = [
  { icon: "key" as IconName, t: "Что получаете", d: "Всю систему целиком: процессы, базу знаний, CRM, активы и обученных людей — плюс 3 месяца бесплатной поддержки после передачи." },
  { icon: "note" as IconName, t: "Сколько стоит", d: "Сумма фиксируется в договоре в первый месяц работы и не меняется. Оплата — разово или тремя траншами, как удобно." },
  { icon: "shield" as IconName, t: "Если не выкупаете", d: "Продолжаете работать в формате аренды или плавно завершаете сотрудничество: всё созданное продолжает работать на вас." },
];

const IN_FIX = [
  "Вся команда: 6 ролей под одной крышей",
  "Стратегия, планирование, юнит-экономика",
  "Запуск и ведение всех каналов",
  "Отчётность четырёх уровней",
  "CRM, коллтрекинг и сквозная аналитика",
  "Дизайн и контент",
  "Еженедельные встречи и план-факт",
  "Право выкупа системы через 12 месяцев",
];

const NOT_FIX = [
  "Рекламный бюджет — по медиаплану, с отчётом до рубля",
  "Крупные продакшн-съёмки, если нужны проекту",
  "Сторонние лицензии и платные сервисы",
  "Офлайн-ивенты вне плана продвижения",
  "Задачи, не связанные с маркетингом и продажами",
];

export default function Product() {
  usePageMeta(
    "Удалённый отдел маркетинга: как устроена система | Gruzer & Ko",
    "Продукт Gruzer & Ko: три слоя системы, 6 ролей в команде, 5 этапов внедрения, 4 уровня отчётности и механика выкупа отдела маркетинга."
  );
  const [report, setReport] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Продукт" }]}
        eyebrow="Продукт · как устроена система"
        title={["Удалённый отдел маркетинга,", "спроектированный как механизм"]}
        sub="Три слоя, шесть ролей, пять этапов и четыре уровня отчётности. Всё, что система создаёт, с первого дня принадлежит вам — и может быть выкуплено через 12 месяцев."
      >
        <CtaLink />
        <Link to="/audit" className="btn-outline-dark">Сначала аудит</Link>
      </PageHero>

      {/* быстрые факты */}
      <section className="bg-mist border-b border-olive/50">
        <div className="wrap py-5 flex flex-wrap gap-x-10 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-ink/65">
          <span><span className="text-moss font-bold">Фикс</span> 10 000 BYN/мес</span>
          <span><span className="text-moss font-bold">Запуск</span> 90 дней</span>
          <span><span className="text-moss font-bold">Выкуп</span> 12 месяцев</span>
          <span><span className="text-moss font-bold">Команда</span> 6 ролей</span>
          <span><span className="text-moss font-bold">Отчётность</span> 4 уровня</span>
        </div>
      </section>

      {/* три слоя */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-8">01</div>
        <div className="wrap relative z-10">
          <SectionHead code="01 / Устройство" title={<>Что такое отдел: <span className="text-moss">три слоя одной системы</span></>} sub="Уберите любой слой — и останутся либо «руки без головы», либо «голова без рук». Поэтому продукт не делится на услуги." />
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {LAYERS.map((l, i) => (
              <Reveal key={l.t} delay={i * 120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name={l.icon} size={24} /></span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/45">{l.n}</span>
                </div>
                <h3 className="display-3 mt-6">{l.t}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-moss mt-1.5">{l.tag}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 flex-1">{l.d}</p>
                <p className="mt-5 pt-4 border-t border-ink/10 text-xs font-semibold text-ink/50">{l.who}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* состав команды */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead code="02 / Команда" title={<>Шесть ролей — <span className="text-moss">одна ответственность</span></>} sub="Состав подстраивается под этап: на сборке больше интеграций и трафика, на автоматизации — аналитики. Для вас меняется загрузка ролей, а не договор." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {TEAM.map((r, i) => (
              <Reveal key={r.t} delay={i * 80} className="card-lift rounded-[6px] border border-ink/12 bg-white p-6 md:p-7 hover:border-moss">
                <div className="flex items-center gap-4">
                  <span className="w-11 h-11 rounded-[4px] border border-moss/40 text-moss flex items-center justify-center shrink-0"><Icon name={r.icon} size={22} /></span>
                  <h3 className="display-3">{r.t}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/65">{r.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150} className="mt-8 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="users" size={24} /></span>
            <p className="text-[0.98rem] leading-relaxed font-medium flex-1">
              Штатный аналог такой команды — шесть человек и <strong>20 000+ BYN в месяц с налогами</strong>, не считая месяцев найма и притирки.
              В фиксе Gruzer &amp; Ko вся команда уже включена.
            </p>
          </Reveal>
        </div>
      </section>

      {/* пять этапов — вертикальный таймлайн */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div className="lg:sticky lg:top-32 self-start">
            <SectionHead code="03 / Этапы" title={<>Пять этапов — <span className="text-moss">от диагноза до передачи</span></>} sub="Полный цикл — 12 месяцев. На каждом этапе у системы есть измеримый результат и набор артефактов, которые остаются у вас." />
            <Reveal delay={150}>
              <div className="mt-8 rounded-[6px] bg-mist border border-olive p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-moss">Ключевой момент</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  Первые результаты появляются со второго месяца — не нужно ждать год, чтобы понять, работает ли система.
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
                    <p className="mt-3 text-sm leading-relaxed text-ink/70">{s.d}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.arts.map((a) => (
                        <span key={a} className="font-mono text-[11px] px-2.5 py-1.5 rounded-[3px] bg-moss/10 text-moss">{a}</span>
                      ))}
                    </div>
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
          <SectionHead dark code="04 / Отчётность" title={<>Четыре уровня — <span className="text-olive">от недели до года</span></>} sub="Вы всегда знаете, что происходит с системой: без «вышлем отчёт на следующей неделе» и цифр, нарисованных задним числом." />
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
            <SectionHead code="05 / Артефакты" title={<>Что остаётся у вас — <span className="text-moss">навсегда</span></>} sub="Каждый артефакт создаётся в вашем контуре: на вашем юрлице, в ваших аккаунтах, с вашим доступом. С первого месяца — не «по окончании работ»." />
            <Reveal className="mt-8 rounded-[6px] bg-olive text-ink p-6 md:p-8 flex gap-4">
              <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="key" size={24} /></span>
              <p className="text-[0.95rem] leading-relaxed font-medium">
                Ничего «хранится у нас». Если завтра сотрудничество закончится — система продолжит работать без нас.
                Удерживать клиента заложничеством аккаунтов — антипринцип Gruzer &amp; Ko.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120} className="rounded-[6px] border border-ink/12 bg-white p-7 md:p-9">
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {ARTIFACTS.map((a) => (
                <li key={a} className="flex gap-3 text-sm leading-relaxed text-ink/75">
                  <Icon name="check" size={18} className="text-moss shrink-0 mt-0.5" />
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
          <SectionHead code="06 / Выкуп" title={<>Механика выкупа — <span className="text-moss">прозрачная, как и всё остальное</span></>} />
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {BUYOUT_MECH.map((b, i) => (
              <Reveal key={b.t} delay={i * 120} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss">
                <span className="w-12 h-12 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center"><Icon name={b.icon} size={24} /></span>
                <h3 className="display-3 mt-5">{b.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{b.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* что входит в фикс */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -left-8 bottom-0">07</div>
        <div className="wrap relative z-10">
          <SectionHead code="07 / Фикс" title={<>Что входит в 10 000 BYN — <span className="text-moss">и что нет</span></>} sub="Фикс — это вся система. Отдельно оплачиваются только внешние расходы, которые планируются заранее." />
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <Reveal className="rounded-[6px] border-2 border-moss bg-white p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name="check" size={20} strokeWidth={2.6} /></span>
                <h3 className="display-3">Входит в фикс</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {IN_FIX.map((x) => (
                  <li key={x} className="flex gap-3 text-sm leading-relaxed text-ink/75">
                    <span className="text-moss mt-[7px]"><Diamond size={5} /></span>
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
                    <span className="text-ink/30 mt-[7px]"><Diamond size={5} /></span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={150} className="mt-6 rounded-[6px] bg-olive text-ink p-6 md:p-8 text-[0.98rem] leading-relaxed font-medium flex gap-4">
            <span className="w-12 h-12 rounded-[4px] bg-ink text-olive flex items-center justify-center shrink-0"><Icon name="note" size={24} /></span>
            <p>Рекламный бюджет — отдельно и прозрачно: по согласованному медиаплану, с отчётом до рубля. Никаких «накруток на бюджет» и скрытых комиссий — это зафиксировано в договоре.</p>
          </Reveal>
        </div>
      </section>

      {/* продуктовый FAQ */}
      <section className="bg-white section-pad border-t border-ink/8">
        <div className="wrap grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div>
            <SectionHead code="08 / FAQ" title={<>Пять вопросов <span className="text-moss">о продукте</span></>} sub="Больше ответов — на странице FAQ: пять тем, двадцать вопросов." />
            <Reveal delay={150}>
              <Link to="/faq" className="btn-outline mt-8">Открыть FAQ <Icon name="arrow-right" size={18} /></Link>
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
            <SectionHead dark code="09 / Следующий шаг" title={<>Посмотрим, соберётся ли система <span className="text-olive">под ваш бизнес</span></>} sub="Диагностика — 30 минут: разбор воронки и цифр, честный ответ о потенциале. Если потенциала нет — так и скажем." />
            <div className="grid sm:grid-cols-3 gap-4 mt-9">
              <Stat dark end={90} label="дней" sub="до работающей системы" />
              <Stat dark end={10} suffix=" 000" label="BYN/мес" sub="фикс без скрытых платежей" format={false} />
              <Stat dark end={12} label="месяцев" sub="до права выкупа" />
            </div>
          </div>
          <Reveal delay={150}>
            <div id="lead-form" className="scroll-mt-28">
              <LeadForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
