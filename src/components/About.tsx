import {
  BadgeCheck,
  HeartHandshake,
  MessageCircle,
  Microscope,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useLang } from "../i18n";
import { IMAGES, whatsappLink } from "../config";
import { Reveal, SectionHeading } from "./ui";

const FEATURE_ICONS = [ShieldCheck, Microscope, HeartHandshake, Wallet];

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute top-20 end-[-10%] h-[24rem] w-[24rem] rounded-full bg-turq-500/10 blur-[110px]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* الصورة */}
        <Reveal scale className="order-2 lg:order-1">
          <div className="relative">
            <div className="glass-strong overflow-hidden rounded-[2rem] p-2.5">
              <img
                src={IMAGES.about}
                alt="طبيب أسنان يفحص مريضة في العيادة"
                className="aspect-[4/3] w-full rounded-[1.6rem] object-cover"
                loading="lazy"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -end-6 -z-10 h-full w-full rounded-[2rem] border border-turq-400/20"
            />
            <div className="glass absolute -bottom-6 start-6 flex items-center gap-3 rounded-2xl px-5 py-4 animate-float-slow">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-mint-300 to-turq-500 text-navy-950">
                <BadgeCheck className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-black text-white">
                  {t.about.features[0].title}
                </span>
                <span className="block text-xs text-slate-300/85">
                  {t.about.features[0].text}
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* النص */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            align="start"
            kicker={t.about.kicker}
            title={
              <>
                {t.about.title}{" "}
                <span className="text-gradient">{t.about.titleAccent}</span>
              </>
            }
          />
          <Reveal delay={200}>
            <p className="mt-5 leading-relaxed text-slate-300/90">{t.about.text1}</p>
            <p className="mt-3 leading-relaxed text-slate-300/90">{t.about.text2}</p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.about.features.map((feature, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <Reveal key={feature.title} delay={i * 100}>
                  <div className="glass group h-full rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1.5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-turq-400/15 text-turq-300 transition-colors group-hover:bg-turq-400 group-hover:text-navy-950">
                      <Icon className="h-5.5 w-5.5" />
                    </span>
                    <h3 className="mt-3 font-black text-white">{feature.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300/85">
                      {feature.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={300}>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8 inline-flex items-center gap-3 rounded-2xl px-7 py-4 font-black text-navy-950"
            >
              <MessageCircle className="h-5 w-5" />
              {t.about.cta}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
