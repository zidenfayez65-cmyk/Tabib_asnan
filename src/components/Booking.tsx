import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { useLang } from "../i18n";
import { TIME_SLOTS, whatsappLink } from "../config";
import { Reveal, SectionHeading } from "./ui";

interface FormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

const EMPTY: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  notes: "",
};

export default function Booking() {
  const { t } = useLang();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  /* تعبئة الخدمة تلقائياً إذا اختارها المريض من بطاقات الخدمات */
  useEffect(() => {
    try {
      const selected = sessionStorage.getItem("selected-service");
      if (selected) {
        setForm((f) => ({ ...f, service: selected }));
        sessionStorage.removeItem("selected-service");
      }
    } catch {
      /* ignore */
    }
  }, []);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.service ||
      !form.date ||
      !form.time
    ) {
      setError(t.booking.required);
      return;
    }

    const message = t.booking.whatsappMsg(
      form.name.trim(),
      form.phone.trim(),
      form.service,
      form.date,
      form.time,
      form.notes.trim()
    );

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
    window.setTimeout(() => setSent(false), 6000);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="relative scroll-mt-24 overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute top-10 end-[-10%] h-[26rem] w-[26rem] rounded-full bg-sky-glow/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.booking.kicker}
          title={
            <>
              {t.booking.title}{" "}
              <span className="text-gradient">{t.booking.titleAccent}</span>
            </>
          }
          subtitle={t.booking.subtitle}
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-5">
          {/* النموذج */}
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-[2rem] p-6 sm:p-9"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* الاسم */}
                <div>
                  <label htmlFor="bk-name" className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
                    <User className="h-4 w-4 text-turq-300" />
                    {t.booking.name}
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    className="field"
                    placeholder={t.booking.namePh}
                    value={form.name}
                    onChange={set("name")}
                    autoComplete="name"
                    required
                  />
                </div>

                {/* الهاتف */}
                <div>
                  <label htmlFor="bk-phone" className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
                    <Phone className="h-4 w-4 text-turq-300" />
                    {t.booking.phone}
                  </label>
                  <input
                    id="bk-phone"
                    type="tel"
                    className="field"
                    placeholder={t.booking.phonePh}
                    value={form.phone}
                    onChange={set("phone")}
                    autoComplete="tel"
                    dir="ltr"
                    style={{ textAlign: "start" }}
                    required
                  />
                </div>

                {/* الخدمة */}
                <div>
                  <label htmlFor="bk-service" className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
                    <Sparkles className="h-4 w-4 text-turq-300" />
                    {t.booking.service}
                  </label>
                  <select
                    id="bk-service"
                    className="field"
                    value={form.service}
                    onChange={set("service")}
                    required
                  >
                    <option value="">{t.booking.servicePh}</option>
                    {t.services.list.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* التاريخ */}
                <div>
                  <label htmlFor="bk-date" className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
                    <CalendarDays className="h-4 w-4 text-turq-300" />
                    {t.booking.date}
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    className="field"
                    value={form.date}
                    min={today}
                    onChange={set("date")}
                    required
                  />
                </div>

                {/* الوقت */}
                <div className="sm:col-span-2">
                  <label htmlFor="bk-time" className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-200">
                    <Clock3 className="h-4 w-4 text-turq-300" />
                    {t.booking.time}
                  </label>
                  <select
                    id="bk-time"
                    className="field"
                    value={form.time}
                    onChange={set("time")}
                    required
                  >
                    <option value="">{t.booking.timePh}</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ملاحظات */}
                <div className="sm:col-span-2">
                  <label htmlFor="bk-notes" className="mb-2 block text-sm font-bold text-slate-200">
                    {t.booking.notes}
                  </label>
                  <textarea
                    id="bk-notes"
                    className="field min-h-[5.5rem] resize-y"
                    placeholder={t.booking.notesPh}
                    value={form.notes}
                    onChange={set("notes")}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-bold text-red-300">
                  {error}
                </p>
              )}
              {sent && (
                <p role="status" className="mt-4 flex items-center gap-2 rounded-xl border border-mint-300/30 bg-mint-300/10 px-4 py-3 text-sm font-bold text-mint-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  {t.booking.success}
                </p>
              )}

              <button
                type="submit"
                className="btn-primary mt-7 flex w-full items-center justify-center gap-3 rounded-2xl px-7 py-4.5 text-lg font-black text-navy-950"
              >
                <Send className="h-5 w-5 rtl:-scale-x-100" />
                {t.booking.submit}
              </button>
            </form>
          </Reveal>

          {/* الجانب التعريفي */}
          <Reveal delay={150} className="lg:col-span-2">
            <div className="glass relative overflow-hidden rounded-[2rem] p-8">
              <div
                aria-hidden="true"
                className="absolute -top-16 end-[-20%] h-44 w-44 rounded-full bg-turq-400/15 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-mint-300 to-turq-500 text-navy-950 shadow-[0_16px_35px_-12px_rgba(45,212,191,0.55)]">
                  <MessageCircle className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-2xl font-black text-white">
                  {t.booking.sideTitle}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-300/90">
                  {t.booking.sideText}
                </p>
                <ul className="mt-6 space-y-3.5">
                  {t.booking.sidePoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm font-bold text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint-300" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
