import React from "react";
import { Icon } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { CtaLink, FounderPhoto, Reveal, SectionHead, usePageMeta } from "../components/ui";

const PRINCIPLES = [
  { n: "01", t: "Одна точка ответственности", d: "За систему отвечает один подрядчик. Не «смежники не успели», а план-факт и один разговор по существу." },
  { n: "02", t: "Цифры вместо мнений", d: "Любое решение — от медиаплана до замены креатива — начинается с цифр. Ощущения — гипотезы, не аргументы." },
  { n: "03", t: "Система вместо героизма", d: "Регламенты и автоматизация вместо «подвига к дедлайну». Если процесс держится на одном человеке — это риск, а не актив." },
  { n: "04", t: "Знания — клиенту", d: "Всё, что создаём, фиксируется в базе знаний и регламентах компании. Уйти от нас легко — по дизайну модели." },
  { n: "05", t: "Не больше 5 клиентов", d: "Глубина погружения важнее оборота. Потолок в 5 проектов — не маркетинговый ход, а производственное ограничение." },
];

const NOT_DO = [
  { t: "Не продаём «лиды к пятнице»", d: "Без диагноза продукта, маржи и воронки быстрые лиды — это сжигание бюджета с красивой отчётностью." },
  { t: "Не берём проекты без участия собственника", d: "Система строится на продуктовых и управленческих решениях. Без собственника она превращается в имитацию." },
  { t: "Не держим аккаунты и данные в заложниках", d: "Кабинеты, сайт и CRM — на вашем юрлице с первого дня. Расставание не должно быть «миграцией»." },
  { t: "Не обещаем того, что нельзя посчитать", d: "Гарантии «роста ×3» — признак того, что вам продают не систему, а надежду. Мы продаём диагностируемый процесс." },
];

const MILESTONES = [
  { y: "2009", t: "Полевые продажи", d: "Первые годы — в продажах «ногами»: от мерчандайзера до руководителя группы. Понимание, что маркетинг без продаж — декорация." },
  { y: "2013", t: "Агентская модель", d: "Запуск проектов в формате агентства: кампании, сайты, SMM. Рост есть — и растёт раздражение: агентство отвечает за задачи, а за результат — клиент." },
  { y: "2018", t: "Свои команды", d: "Переход к формату «команда под бизнес»: стратег + исполнители под управлением одного центра. Первые проекты с полным циклом и выкупом наработок." },
  { y: "2023", t: "Gruzer & Ko", d: "Модель crystallizes в продукт: аренда готового отдела маркетинга с фиксом 10 000 BYN и правом выкупа за 12 месяцев. Потолок — 5 клиентов." },
];

const TEAM_ROLES = [
  { icon: "compass" as const, t: "Стратег", d: "стратегия, юнит-экономика, план-факт" },
  { icon: "megaphone" as const, t: "Маркетолог", d: "каналы, кампании, акции" },
  { icon: "bolt" as const, t: "Трафик", d: "контекст, таргет, медиабаинг" },
  { icon: "doc" as const, t: "Контент и SMM", d: "тексты, соцсети, прогрев" },
  { icon: "pen" as const, t: "Дизайн", d: "бренд, креативы, упаковка" },
  { icon: "chart" as const, t: "Аналитика и CRM", d: "сквозная аналитика, интеграции" },
];

export default function About() {
  usePageMeta(
    "О компании Gruzer & Ko: маркетинговый инжиниринг",
    "Gruzer & Ko — маркетинговый инжиниринг из Минска: почему мы не агентство, как пришли к модели аренды отдела маркетинга с правом выкупа, принципы и команда."
  );

  return (
    <>
      <PageHero
        crumbs={[{ label: "О компании" }]}
        eyebrow="О компании · манифест"
        title={["Мы не агентство.", "И это принципиально."]}
        sub="Gruzer & Ko — маркетинговый инжиниринг: мы собираем отделы маркетинга как системы, отдаём их в аренду и передаём клиентам в собственность. Ниже — почему модель устроена именно так."
      >
        <CtaLink>Познакомиться лично</CtaLink>
      </PageHero>

      {/* манифест */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-8">01</div>
        <div className="wrap relative z-10 max-w-4xl">
          <SectionHead code="01 / Манифест" title={<>Почему <span className="text-moss">не агентство</span></>} />
          <Reveal delay={120}>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-ink/75">
              <p>
                Агентство продаёт часы и услуги: кампании, посты, макеты. Оно старается — но отвечает за свои задачи, а за результат
                отвечает клиент. Когда что-то не складывается, начинается поиск виноватых между подрядчиками: трафик, SMM, сайт, продажи…
              </p>
              <p>
                Мы отвечаем за результат целиком. Поэтому у модели три следствия: <strong className="text-ink">одна точка ответственности</strong> —
                план-факт по системе, а не по задачам; <strong className="text-ink">знания остаются в компании клиента</strong> — регламенты и база знаний
                с первого дня; и <strong className="text-ink">право выкупа</strong> — через 12 месяцев система становится вашей собственностью.
              </p>
              <p>
                Выкуп — главный тест честности модели. Агентство заинтересовано удерживать клиента годами. Мы заинтересованы собрать систему,
                которая работает без нас, — потому что именно за это нас будут рекомендовать.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* основатель */}
      <section className="bg-white section-pad">
        <div className="wrap grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <FounderPhoto size={280} className="!w-[170px] !h-[170px] md:!w-[280px] md:!h-[280px]" />
          </Reveal>
          <div>
            <SectionHead code="02 / Основатель" title={<>Сергей Грузер</>} sub="15+ лет в маркетинге и продажах: от полевых продаж до руководителя направления, от агентских проектов — к собственной модели." />
            <Reveal delay={120}>
              <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-ink/75 max-w-2xl">
                <p>
                  «Я начинал в продажах и много лет строил маркетинг для других — в агентствах и инхаус-командах. В какой-то момент стало
                  очевидно: клиенту нужны не услуги, а работающая система и кто-то, кто за неё ответит. Так из проектной работы вырос Gruzer &amp; Ko».
                </p>
              </div>
              <div className="mt-7 rounded-[6px] bg-olive text-ink p-6 md:p-7 max-w-2xl flex gap-4">
                <span className="font-display font-bold text-3xl md:text-4xl shrink-0 tnum">5</span>
                <p className="text-[0.95rem] leading-relaxed font-medium">
                  клиентов одновременно — максимум, который мы себе разрешаем. Глубина погружения — производственный ресурс, и он не бесконечен.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* как пришли к модели */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[11rem] md:text-[17rem] -left-6 top-8">03</div>
        <div className="wrap relative z-10">
          <SectionHead dark code="03 / Путь" title={<>Как мы пришли <span className="text-olive">к этой модели</span></>} sub="Четыре поворота за пятнадцать лет — от «продавать больше» до «собирать системы и передавать их клиентам»." />
          <div className="relative mt-12 max-w-3xl">
            <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-olive/60" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <Reveal key={m.y} delay={i * 90} className="relative pl-10">
                  <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-moss border-[3px] border-ink pulse-dot" style={{ animationDelay: `${i * 350}ms` }} />
                  <div className="rounded-[6px] border border-white/12 bg-white/[0.04] p-6 md:p-7">
                    <p className="font-display font-bold text-olive text-2xl tnum">{m.y}</p>
                    <h3 className="display-3 text-white mt-2">{m.t}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">{m.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* принципы */}
      <section className="bg-white section-pad">
        <div className="wrap">
          <SectionHead code="04 / Принципы" title={<>Пять правил <span className="text-moss">работы</span></>} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 90} className={`card-lift rounded-[6px] border border-olive bg-white p-6 md:p-7 hover:border-moss ${i >= 3 ? "lg:col-span-1 sm:last:col-span-2 lg:last:col-span-1" : ""}`}>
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
          <SectionHead code="05 / Границы" title={<>Что мы <span className="text-moss">НЕ делаем</span></>} sub="Границы — часть продукта. Четыре «нет», которые экономят время обеим сторонам." />
          <div className="grid sm:grid-cols-2 gap-6 mt-12 max-w-4xl">
            {NOT_DO.map((x, i) => (
              <Reveal key={x.t} delay={i * 90} className="card-lift rounded-[6px] border border-ink/12 bg-mist/60 p-6 md:p-7 hover:border-moss">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center shrink-0"><Icon name="cross" size={18} strokeWidth={2.6} /></span>
                  <h3 className="font-semibold leading-snug">{x.t}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* команда */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-8 bottom-4">06</div>
        <div className="wrap relative z-10">
          <SectionHead code="06 / Команда" title={<>Роли, а не <span className="text-moss">«ресурсы»</span></>} sub="Команда собирается под задачу клиента — без раздутых штатов и «менеджеров ради менеджеров»." />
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
              Загрузка ролей меняется по этапам: на сборке больше трафика и интеграций, на автоматизации — аналитики.
              Для клиента это происходит внутри фикса — без пересмотра договора и «докупки часов».
            </p>
          </Reveal>
        </div>
      </section>

      {/* финальный CTA */}
      <section className="relative bg-ink noise grid-dark section-pad overflow-hidden">
        <div className="wrap relative z-10 grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-start">
          <div>
            <SectionHead dark code="07 / Знакомство" title={<>Лучший способ проверить — <span className="text-olive">поговорить</span></>} sub="Диагностика — это и есть знакомство: 30 минут про ваш бизнес, наши вопросы и честные ответы с обеих сторон." />
            <Reveal delay={150}>
              <div className="mt-8 space-y-3">
                {["Разбор вашей воронки и цифр", "Честный ответ: есть ли потенциал", "Понимание, подходим ли мы друг другу"].map((x) => (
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
