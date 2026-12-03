import { ArrowLeft, ArrowRight, Crown, Sparkles, Syringe } from "lucide-react";
import { useLang } from "../i18n";
import { Reveal, SectionHeading, TiltCard } from "./ui";
import { BracesIcon, ImplantIcon, RootCanalIcon, ToothIcon } from "./icons";
import { cn } from "../utils/cn";

const ICONS = [
  ToothIcon, // علاج تسوس الأسنان
  Sparkles, // تنظيف وتبييض
  BracesIcon, // تقويم الأسنان
  ImplantIcon, // زراعة الأسنان
  RootCanalIcon, // علاج العصب
  Crown, // التركيبات والتجميل
  Syringe, // جراحة الفم والأسنان
];

const GRADIENTS = [
  "from-mint-300 to-turq-500",
  "from-turq-300 to-sky-glow",
  "from-sky-glow to-turq-500",
  "from-mint-400 to-turq-400",
  "from-turq-400 to-mint-300",
  "from-sky-glow to-mint-400",
  "from-mint-300 to-sky-glow",
];

export default function Services() {
  const { t, lang } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const bookService = (title: string) => {
    /* حفظ الخدمة المختارة لملء نموذج الحجز تلقائياً */
    try {
      sessionStorage.setItem("selected-service", title);
    } catch {
      /* ignore */
    }
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.services.kicker}
          title={
            <>
              {t.services.title}{" "}
              <span className="text-gradient">{t.services.titleAccent}</span>
            </>
          }
          subtitle={t.services.subtitle}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.list.map((service, i) => {
            const Icon = ICONS[i];
            const isLast = i === t.services.list.length - 1;
            return (
              <Reveal
                key={service.title}
                delay={(i % 3) * 110}
                className={cn(isLast && "sm:col-span-2 lg:col-span-1 lg:col-start-2")}
              >
                <TiltCard className="glass group overflow-hidden rounded-[1.75rem] p-7">
                  {/* زخرفة خلفية */}
                  <div
                    aria-hidden="true"
                    className="absolute -end-10 -top-10 h-36 w-36 rounded-full bg-turq-400/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative">
                    <div
                      className={cn(
                        "inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-navy-950 shadow-[0_16px_35px_-12px_rgba(45,212,191,0.55)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6",
                        GRADIENTS[i]
                      )}
                    >
                      <Icon className="h-8 w-8" />
                    </div>

                    <h3 className="mt-6 text-xl font-black text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate-300/85">
                      {service.desc}
                    </p>

                    <button
                      onClick={() => bookService(service.title)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-black text-turq-300 transition-all hover:gap-3 hover:text-mint-300"
                    >
                      {t.services.book}
                      <Arrow className="h-4 w-4" />
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
