import { MessageCircle, Quote, Star } from "lucide-react";
import { useLang } from "../i18n";
import { whatsappLink } from "../config";
import { Reveal, SectionHeading } from "./ui";

export default function Testimonials() {
  const { t } = useLang();

  return (
    <section id="testimonials" className="relative scroll-mt-24 overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute bottom-0 start-[-8%] h-[22rem] w-[22rem] rounded-full bg-mint-400/10 blur-[110px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.testimonials.kicker}
          title={
            <>
              {t.testimonials.title}{" "}
              <span className="text-gradient">{t.testimonials.titleAccent}</span>
            </>
          }
          subtitle={t.testimonials.subtitle}
        />

        <Reveal delay={200} scale>
          <div className="glass relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-[2rem] p-8 text-center sm:p-12">
            {/* زخرفة */}
            <div
              aria-hidden="true"
              className="absolute -top-16 start-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-turq-400/15 blur-3xl rtl:translate-x-1/2"
            />
            <div className="relative">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-mint-300 to-turq-500 text-navy-950 shadow-[0_18px_40px_-14px_rgba(45,212,191,0.6)]">
                <Quote className="h-8 w-8 fill-current" />
              </span>

              {/* نجوم فارغة — بانتظار التقييمات الحقيقية */}
              <div
                className="mt-6 flex items-center justify-center gap-1.5"
                aria-hidden="true"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-6 w-6 text-turq-400/50"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <h3 className="mt-5 text-2xl font-black text-white">
                {t.testimonials.emptyTitle}
              </h3>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-300/90">
                {t.testimonials.emptyText}
              </p>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8 inline-flex items-center gap-3 rounded-2xl px-7 py-4 font-black text-navy-950"
              >
                <MessageCircle className="h-5 w-5" />
                {t.testimonials.cta}
              </a>
              <p className="mt-4 text-sm text-slate-400/85">
                {t.testimonials.ctaText}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
