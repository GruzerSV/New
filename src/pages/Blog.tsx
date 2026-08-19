import React from "react";
import { Icon } from "../components/icons";
import { Reveal, usePageMeta } from "../components/ui";

const POSTS = [
  {
    cat: "Модели работы",
    date: "12.01.2026",
    read: "8 мин",
    t: "Фикс, процент или часы: как платить отделу маркетинга и не проиграть",
    d: "Разбираем три модели оплаты маркетинга: где компания теряет деньги на мотивации и почему фикс за систему оказывается дешевле «бесплатных» процентов.",
  },
  {
    cat: "B2B-маркетинг",
    date: "25.11.2025",
    read: "11 мин",
    t: "Почему «лиды по 5 рублей» убивают B2B-продажи",
    d: "Дешёвый лид — дорогая сделка. Как скоринг и нуртуринг меняют экономику воронки, и какие метрики показывать отделу продаж вместо CPL.",
  },
  {
    cat: "Аналитика",
    date: "03.10.2025",
    read: "9 мин",
    t: "CRM внедрена, а заявки всё равно теряются: чек-лист из 12 проверок",
    d: "Внедрение CRM — не проект, а процесс. Двенадцать точек, в которых лиды «испаряются» между сайтом, коллтрекингом и менеджером.",
  },
  {
    cat: "Планирование",
    date: "18.08.2025",
    read: "7 мин",
    t: "Медиаплан на квартал за один час: рабочая механика",
    d: "Как собрать медиаплан от целей по выручке, а не от «бюджета, который не жалко». Шаблон декомпозиции и типовые ошибки планирования.",
  },
  {
    cat: "Модели работы",
    date: "30.06.2025",
    read: "12 мин",
    t: "Аутсорс против штата: математика, о которой молчат обе стороны",
    d: "Считаем полную стоимость штатного отдела с налогами и сроками найма — и сравниваем с аутсорсом. Спойлер: дело не только в деньгах.",
  },
  {
    cat: "Управление",
    date: "14.05.2025",
    read: "6 мин",
    t: "Как читать отчёт маркетинга и не сойти с ума",
    d: "Какие 7 цифр должны быть в ежемесячном отчёте, что означает «у нас вырос охват» на языке денег и когда отчёт пора переделывать.",
  },
];

export default function Blog() {
  usePageMeta("Блог Gruzer & Ko: статьи о маркетинговом инжиниринге", "Блог Gruzer & Ko работает в прежнем режиме: статьи о моделях работы маркетинга, аналитике, планировании и управлении.");

  return (
    <>
      <section className="relative bg-ink noise grid-dark overflow-hidden">
        <div className="ghost-num ghost-num-dark text-[30vw] md:text-[20rem] -right-8 -bottom-20">Б</div>
        <div className="wrap relative z-10 pt-10 md:pt-16 pb-16 md:pb-20">
          <Reveal>
            <p className="eyebrow eyebrow-olive">Блог · раздел без изменений</p>
          </Reveal>
          <h1 className="display-1 text-white mt-6">
            <span className="lm"><span style={{ animationDelay: "60ms" }}>Записки</span></span>
            <span className="lm"><span style={{ animationDelay: "180ms" }}>маркетингового <span className="text-olive">инженера</span></span></span>
          </h1>
          <Reveal delay={240}>
            <p className="lead text-white/70 mt-6 max-w-2xl">
              Раздел работает в прежнем режиме — структура и архив сохранены. Ниже — свежие материалы о системах, цифрах и моделях работы маркетинга.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-white grid-light section-pad overflow-hidden">
        <div className="wrap relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSTS.map((p, i) => (
              <Reveal key={p.t} delay={(i % 3) * 100} className="card-lift rounded-[6px] border border-olive bg-white p-7 flex flex-col hover:border-moss group">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss border border-moss/40 rounded-[3px] px-2.5 py-1">{p.cat}</span>
                  <span className="font-mono text-[11px] text-ink/40 tnum">{p.date}</span>
                </div>
                <h2 className="display-3 mt-5 text-[1.02rem] leading-snug group-hover:text-moss transition-colors duration-300">{p.t}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/60 flex-1">{p.d}</p>
                <div className="mt-6 pt-4 border-t border-ink/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45 flex items-center gap-2">
                    <Icon name="clock" size={14} className="text-moss" /> {p.read}
                  </span>
                  <a
                    href="https://gruzer.by/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-moss"
                  >
                    Читать <Icon name="arrow-right" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 rounded-[6px] bg-mist border border-olive p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <span className="w-12 h-12 rounded-[4px] bg-moss text-white flex items-center justify-center shrink-0"><Icon name="doc" size={24} /></span>
            <p className="text-[0.95rem] leading-relaxed text-ink/70 flex-1">
              Полный архив блога, подписка и RSS доступны на основном сайте{" "}
              <a href="https://gruzer.by/" target="_blank" rel="noopener noreferrer" className="text-moss font-bold hover:underline">gruzer.by</a>.
              Структура и контент раздела не менялись — как и было договорено.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
