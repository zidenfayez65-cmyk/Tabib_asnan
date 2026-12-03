import { useEffect, useState } from "react";
import { Clock3, MessageCircle } from "lucide-react";
import { useLang } from "../i18n";
import { WORKING_HOURS, whatsappLink } from "../config";
import { Reveal, SectionHeading } from "./ui";
import { cn } from "../utils/cn";

/* تحويل "HH:MM" إلى دقائق */
const toMinutes = (hm: string) => {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
};

export default function WorkingHours() {
  const { t } = useLang();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const today = now.getDay();
  const todayHours = WORKING_HOURS.find((d) => d.day === today);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const isOpen =
    todayHours?.open &&
    todayHours?.close &&
    nowMinutes >= toMinutes(todayHours.open) &&
    nowMinutes < toMinutes(todayHours.close);

  /* ترتيب الأيام: يبدأ من اليوم الحالي */
  const ordered = [...WORKING_HOURS].sort((a, b) => {
    const order = (d: number) => (d - today + 7) % 7;
    return order(a.day) - order(b.day);
  });

  return (
    <section id="hours" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.hours.kicker}
          title={
            <>
              {t.hours.title}{" "}
              <span className="text-gradient">{t.hours.titleAccent}</span>
            </>
          }
          subtitle={t.hours.subtitle}
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-5">
          {/* مؤشر الحالة */}
          <Reveal className="lg:col-span-2">
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 text-center">
              <div
                aria-hidden="true"
                className="absolute -top-20 start-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-turq-400/15 blur-3xl rtl:translate-x-1/2"
              />
              <div className="relative">
                <span
                  className={cn(
                    "mx-auto flex h-20 w-20 items-center justify-center rounded-3xl text-navy-950 shadow-lg",
                    isOpen
                      ? "bg-gradient-to-br from-mint-300 to-turq-500"
                      : "bg-gradient-to-br from-slate-400 to-slate-500"
                  )}
                >
                  <Clock3 className="h-10 w-10" />
                </span>
                <h3 className="mt-6 text-2xl font-black text-white">
                  {isOpen ? t.hours.openNow : t.hours.closedNow}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                  {t.hours.days[today]}
                  {todayHours?.open && todayHours?.close
                    ? ` — ${todayHours.open} / ${todayHours.close}`
                    : ` — ${t.hours.closed}`}
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-7 inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 font-black text-navy-950"
                >
                  <MessageCircle className="h-5 w-5" />
                  {t.nav.bookNow}
                </a>
              </div>
            </div>
          </Reveal>

          {/* جدول الأيام */}
          <Reveal delay={150} className="lg:col-span-3">
            <div className="glass overflow-hidden rounded-[2rem]">
              <ul className="divide-y divide-white/8">
                {ordered.map((day) => {
                  const isToday = day.day === today;
                  return (
                    <li
                      key={day.day}
                      className={cn(
                        "flex items-center justify-between gap-4 px-6 py-4 transition-colors sm:px-8",
                        isToday && "bg-turq-400/10"
                      )}
                    >
                      <span
                        className={cn(
                          "flex items-center gap-3 font-bold",
                          isToday ? "text-turq-300" : "text-slate-200"
                        )}
                      >
                        {t.hours.days[day.day]}
                        {isToday && (
                          <span className="rounded-full bg-turq-400/20 px-2.5 py-0.5 text-[0.68rem] font-black text-turq-300">
                            {isOpen ? t.hours.openNow : t.hours.closedNow}
                          </span>
                        )}
                      </span>
                      <span
                        className={cn(
                          "font-black tabular-nums",
                          day.open ? "text-white" : "text-slate-500"
                        )}
                        dir="ltr"
                      >
                        {day.open && day.close
                          ? `${day.open} – ${day.close}`
                          : t.hours.closed}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="mt-5 text-center text-sm text-slate-400/85 lg:text-start">
              {t.hours.note}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
