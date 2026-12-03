import {
  ArrowDown,
  CalendarCheck,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { useLang } from "../i18n";
import { IMAGES, whatsappLink } from "../config";
import { Reveal } from "./ui";

export default function Hero() {
  const { t } = useLang();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* خلفية */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 via-navy-950 to-navy-950" />
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 start-1/4 h-[30rem] w-[30rem] rounded-full bg-turq-500/15 blur-[130px] animate-float-slow" />
        <div className="absolute top-40 end-[-8%] h-[26rem] w-[26rem] rounded-full bg-sky-glow/12 blur-[120px] animate-float-slower" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        {/* -------- النص -------- */}
        <div className="text-center lg:text-start">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-turq-400/30 bg-turq-400/10 px-4 py-2 text-sm font-bold text-turq-300 backdrop-blur-md">
              <Sparkles className="h-4 w-4" />
              {t.hero.badge}
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 text-[2.6rem] font-black leading-[1.2] text-white sm:text-6xl lg:text-[4.2rem] lg:leading-[1.15]">
              {t.hero.titleA}{" "}
              <span className="text-gradient">{t.hero.titleB}</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300/90 lg:mx-0">
              {t.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group inline-flex w-full items-center justify-center gap-3 rounded-2xl px-7 py-4 text-base font-black text-navy-950 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
                {t.hero.ctaWhatsapp}
              </a>
              <button
                onClick={() => scrollTo("services")}
                className="btn-ghost inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white backdrop-blur-md sm:w-auto"
              >
                <CalendarCheck className="h-5 w-5 text-turq-300" />
                {t.hero.ctaServices}
              </button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
              {[t.hero.trust1, t.hero.trust2, t.hero.trust3].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-bold text-slate-300/90"
                >
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-mint-300" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* -------- الصور -------- */}
        <Reveal delay={250} scale>
          <div className="relative mx-auto max-w-[34rem] lg:max-w-none">
            {/* الإطار الرئيسي */}
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-2.5">
              <img
                src={IMAGES.heroMain}
                alt="عيادة الدكتور كنتاش لطب الأسنان — غرفة العلاج"
                className="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="absolute inset-2.5 rounded-[1.6rem] bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"
              />
            </div>

            {/* صورة ثانوية عائمة */}
            <div className="glass absolute -bottom-10 -start-3 w-44 overflow-hidden rounded-3xl p-1.5 shadow-2xl animate-float-slow sm:-start-8 sm:w-56">
              <img
                src={IMAGES.heroSecondary}
                alt="طبيب الأسنان أثناء العلاج"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
                loading="lazy"
              />
            </div>

            {/* بطاقة عائمة: الراحة */}
            <div className="glass absolute -top-5 end-2 flex items-center gap-3 rounded-2xl px-4 py-3 animate-float-slower sm:end-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-mint-300 to-turq-500 text-navy-950">
                <Star className="h-5 w-5 fill-current" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-black text-white">
                  {t.hero.card1Title}
                </span>
                <span className="block text-xs font-medium text-slate-300/85">
                  {t.hero.card1Text}
                </span>
              </span>
            </div>

            {/* بطاقة عائمة: الحجز */}
            <button
              onClick={() => scrollTo("booking")}
              className="glass absolute bottom-16 end-0 flex items-center gap-3 rounded-2xl px-4 py-3 text-start animate-float-slow transition-transform hover:scale-[1.04] sm:end-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-turq-400 to-sky-glow text-navy-950">
                <CalendarCheck className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-black text-white">
                  {t.hero.card2Title}
                </span>
                <span className="block text-xs font-medium text-slate-300/85">
                  {t.hero.card2Text}
                </span>
              </span>
            </button>
          </div>
        </Reveal>
      </div>

      {/* مؤشر التمرير */}
      <div className="relative mt-20 flex justify-center lg:mt-24">
        <button
          onClick={() => scrollTo("services")}
          className="group flex flex-col items-center gap-2 text-slate-400 transition-colors hover:text-turq-300"
          aria-label={t.hero.scroll}
        >
          <span className="text-xs font-bold tracking-widest">{t.hero.scroll}</span>
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
