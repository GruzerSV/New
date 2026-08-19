import React, { useState } from "react";
import { Icon } from "./icons";
import { Reveal } from "./ui";

export const INDUSTRIES = [
  "Производство и промышленность",
  "Строительство и ремонт",
  "Торговля и дистрибуция",
  "B2B-услуги",
  "Медицина и здоровье",
  "HoReCa",
  "Логистика",
  "Другое",
];

export const TEAM_SIZES = ["10-50 человек", "50-100 человек", "100+ человек"];

interface FormState {
  name: string;
  phone: string;
  email: string;
  industry: string;
  size: string;
}

export default function LeadForm({ title = "Записаться на диагностику", dark = true }: { title?: string; dark?: boolean }) {
  const [form, setForm] = useState<FormState>({ name: "", phone: "", email: "", industry: "", size: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [ticket, setTicket] = useState<string | null>(null);
  const [website, setWebsite] = useState(""); // honeypot

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (website) return; // спам-ловушка
    const er: typeof errors = {};
    if (form.name.trim().length < 2) er.name = "Укажите имя";
    if (form.phone.replace(/[^\d+]/g, "").length < 7) er.phone = "Укажите корректный телефон";
    if (!form.size) er.size = "Выберите штат компании";
    setErrors(er);
    if (Object.keys(er).length) return;
    const num = `GK-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setTicket(num);
  };

  if (ticket) {
    return (
      <Reveal className={`rounded-[6px] border p-8 md:p-10 text-center ${dark ? "bg-white text-ink border-olive" : "bg-white border-moss"}`}>
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-moss text-white mb-5">
          <Icon name="check" size={30} strokeWidth={2.4} />
        </span>
        <h3 className="display-2">Заявка принята</h3>
        <p className="mt-3 text-ink/70">
          Номер вашей заявки — <span className="font-mono font-bold text-moss">{ticket}</span>
        </p>
        <p className="mt-2 text-sm text-ink/55 max-w-md mx-auto">
          Мы свяжемся с вами в течение рабочего дня, чтобы согласовать время диагностики. Копия письма отправлена на{" "}
          <span className="font-mono text-ink/75">contact@gruzer.by</span>.
        </p>
        <button
          onClick={() => {
            setTicket(null);
            setForm({ name: "", phone: "", email: "", industry: "", size: "" });
          }}
          className="btn-outline mt-7 !py-3 !px-6 text-sm cursor-pointer"
        >
          Отправить ещё одну заявку
        </button>
      </Reveal>
    );
  }

  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p className="mt-1.5 text-xs font-semibold text-[#a33d2a] flex items-center gap-1.5">
        <Icon name="cross" size={12} strokeWidth={3} /> {errors[k]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={submit}
      noValidate
      className={`rounded-[6px] border p-6 md:p-9 bg-white text-ink ${dark ? "border-olive shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]" : "border-ink/15"}`}
    >
      <h3 className="display-3">{title}</h3>
      <p className="mt-2 text-sm text-ink/55">
        30 минут · 0 BYN · 0 обязательств. Копия заявки дублируется на <span className="font-mono">contact@gruzer.by</span>.
      </p>

      {/* honeypot */}
      <input
        type="text"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lf-name" className="flabel">
            Имя <span className="text-moss">*</span>
          </label>
          <input id="lf-name" className="field" placeholder="Как к вам обращаться" value={form.name} onChange={set("name")} required />
          {err("name")}
        </div>
        <div>
          <label htmlFor="lf-phone" className="flabel">
            Телефон <span className="text-moss">*</span>
          </label>
          <input id="lf-phone" className="field" type="tel" placeholder="+375 (__) ___-__-__" value={form.phone} onChange={set("phone")} required />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="lf-email" className="flabel">
            Email <span className="text-ink/35">(необязательно)</span>
          </label>
          <input id="lf-email" className="field" type="email" placeholder="you@company.by" value={form.email} onChange={set("email")} />
        </div>
        <div>
          <label htmlFor="lf-industry" className="flabel">
            Сфера бизнеса
          </label>
          <select id="lf-industry" className="field cursor-pointer" value={form.industry} onChange={set("industry")}>
            <option value="">Выберите сферу</option>
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lf-size" className="flabel">
            Штат компании <span className="text-moss">*</span>
          </label>
          <select id="lf-size" className="field cursor-pointer" value={form.size} onChange={set("size")} required>
            <option value="">Выберите количество сотрудников</option>
            {TEAM_SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {err("size")}
        </div>
      </div>

      <button type="submit" className="btn-cta w-full mt-6">
        Записаться на диагностику <Icon name="arrow-right" size={20} />
      </button>
      <p className="mt-3.5 text-[11px] leading-relaxed text-ink/45">
        Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных. Форма защищена от спама.
      </p>
    </form>
  );
}
