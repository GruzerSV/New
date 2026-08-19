import React from "react";
import { Icon, IconName } from "../components/icons";
import LeadForm from "../components/LeadForm";
import PageHero from "../components/PageHero";
import { Reveal, SectionHead, usePageMeta } from "../components/ui";

const CARDS: { icon: IconName; t: string; v: string; href?: string; note: string }[] = [
  {
    icon: "phone",
    t: "Телефон и мессенджеры",
    v: "+375 (44) 515-69-22",
    href: "tel:+375445156922",
    note: "Telegram, WhatsApp, Viber. Звонить можно в рабочее время. Пишите в мессенджеры – отвечаю быстрее.",
  },
  {
    icon: "mail",
    t: "Email",
    v: "contact@gruzer.by",
    href: "mailto:contact@gruzer.by",
    note: "Для документов, брифов и длинных писем. Отвечаю в течение рабочего дня.",
  },
  {
    icon: "pin",
    t: "Офис",
    v: "Минск, пр-т Дзержинского 11-8",
    note: "Встречи по предварительной записи. Без приглашения не приходите – скорее всего, меня не будет на месте.",
  },
];

const SCHEDULE = [
  ["Воскресенье — Четверг", "9:00 — 21:00"],
  ["Пятница", "9:00 — 14:00"],
  ["Суббота", "выходной"],
];

const SOCIALS: { icon: IconName; t: string; handle: string; href: string }[] = [
  { icon: "facebook", t: "Facebook", handle: "sergey.gruzer", href: "https://www.facebook.com/sergey.gruzer" },
  { icon: "linkedin", t: "LinkedIn", handle: "sergey-gruzer", href: "https://www.linkedin.com/in/sergey-gruzer" },
];

export default function Contacts() {
  usePageMeta(
    "Контакты Gruzer & Ko: связаться с нами",
    "Контакты Gruzer & Ko: телефон +375 (44) 515-69-22 (Telegram, WhatsApp, Viber), email contact@gruzer.by, офис: Минск, пр-т Дзержинского 11-8. Запишитесь на бесплатную диагностику."
  );

  return (
    <>
      <PageHero
        crumbs={[{ label: "Контакты" }]}
        eyebrow="Контакты"
        title={["Связаться с Gruzer&Ko"]}
        sub="Три способа. Выбирайте удобный."
      />

      {/* контактные карточки */}
      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="ghost-num text-[11rem] md:text-[17rem] -right-6 top-6">01</div>
        <div className="wrap relative z-10">
          <div className="grid md:grid-cols-3 gap-6">
            {CARDS.map((c, i) => (
              <Reveal key={c.t} delay={i * 100} className="card-lift rounded-[6px] border border-olive bg-white p-7 md:p-8 hover:border-moss flex flex-col">
                <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center"><Icon name={c.icon} size={24} /></span>
                <h2 className="display-3 mt-5">{c.t}</h2>
                {c.href ? (
                  <a href={c.href} className="block font-display font-semibold text-lg md:text-xl mt-2 text-moss hover:text-ink transition-colors duration-300 break-all">
                    {c.v}
                  </a>
                ) : (
                  <p className="font-display font-semibold text-lg md:text-xl mt-2">{c.v}</p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-ink/55 flex-1">{c.note}</p>
                {c.t === "Телефон и мессенджеры" && (
                  <div className="mt-5 flex gap-2.5">
                    {([["telegram", "Telegram"], ["whatsapp", "WhatsApp"], ["viber", "Viber"]] as [IconName, string][]).map(([ic, n]) => (
                      <a
                        key={n}
                        href="tel:+375445156922"
                        aria-label={`Написать в ${n}`}
                        className="w-10 h-10 rounded-[4px] border border-ink/15 flex items-center justify-center text-moss hover:bg-moss hover:text-white hover:border-moss transition-all duration-300"
                      >
                        <Icon name={ic} size={18} />
                      </a>
                    ))}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* режим работы */}
      <section className="bg-white section-pad pt-0 md:pt-0">
        <div className="wrap grid lg:grid-cols-2 gap-6 items-stretch">
          <Reveal className="rounded-[6px] border border-ink/12 bg-white p-7 md:p-9">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center"><Icon name="clock" size={22} /></span>
              <h2 className="display-3">Когда работаем</h2>
            </div>
            <dl className="mt-6 divide-y divide-ink/8">
              {SCHEDULE.map(([d, h]) => (
                <div key={d} className="flex items-center justify-between py-3.5">
                  <dt className="text-sm text-ink/65">{d}</dt>
                  <dd className={`font-mono text-sm font-medium tnum ${h === "выходной" ? "text-ink/35" : "text-moss"}`}>{h}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120} className="rounded-[6px] bg-olive text-ink p-7 md:p-9 flex flex-col justify-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/55">Почему суббота выходной</span>
            <p className="display-3 mt-4 leading-relaxed">Потому что маркетинг – это марафон, не спринт.</p>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Команда должна отдыхать, иначе начнёт ошибаться. А ошибки стоят дороже, чем лишний день простоя.
            </p>
          </Reveal>
        </div>
      </section>

      {/* соцсети */}
      <section className="bg-white section-pad pt-0 md:pt-0">
        <div className="wrap">
          <SectionHead code="Соцсети" title={<>Сергей Грузер <span className="text-moss">лично</span></>} />
          <div className="grid sm:grid-cols-2 gap-6 mt-8 max-w-3xl">
            {SOCIALS.map((s, i) => (
              <Reveal key={s.t} delay={i * 100}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="card-lift group flex items-start gap-4 rounded-[6px] border border-olive bg-white p-6 hover:border-moss">
                  <span className="w-12 h-12 rounded-[4px] bg-moss/10 text-moss flex items-center justify-center shrink-0 group-hover:bg-moss group-hover:text-white transition-colors duration-300">
                    <Icon name={s.icon} size={24} />
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold flex items-center gap-2">
                      {s.t}: <span className="font-mono text-sm text-moss">{s.handle}</span>
                      <Icon name="arrow-right" size={16} className="text-moss opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                    </p>
                    <p className="mt-1.5 text-sm text-ink/55 leading-relaxed">
                      Пишу про маркетинг без глянца, делюсь опытом, показываю изнанку проектов. Подписывайтесь, если интересен подход.
                    </p>
                  </div>
                </a>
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
              code="Заявка"
              title={<>Хотите начать <span className="text-olive">с диагностики?</span></>}
              sub="30 минут, бесплатно, без обязательств. Разберём вашу ситуацию и скажем, сможем ли помочь."
            />
            <Reveal delay={150}>
              <div className="mt-8 rounded-[6px] border border-white/12 bg-white/[0.04] p-6 space-y-3.5">
                {[
                  ["Заявка", "вы отправляете форму — она дублируется на contact@gruzer.by"],
                  ["Согласование", "мы звоним и выбираем время диагностики"],
                  ["Диагностика", "30 минут: воронка, цифры, честные ответы"],
                ].map(([t, d], i) => (
                  <p key={t} className="flex gap-4 text-sm text-white/75">
                    <span className="font-mono text-olive shrink-0 w-6">0{i + 1}</span>
                    <span><strong className="text-white">{t}.</strong> {d}</span>
                  </p>
                ))}
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-olive">Бесплатно. 30 минут. Без обязательств.</p>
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
