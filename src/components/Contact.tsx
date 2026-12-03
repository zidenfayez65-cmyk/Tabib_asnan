import { Clock3, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { useLang } from "../i18n";
import { CLINIC, mapsEmbed, mapsLink, telLink, whatsappLink } from "../config";
import { Reveal, SectionHeading } from "./ui";

export default function Contact() {
  const { t, lang } = useLang();

  const cards = [
    {
      icon: Phone,
      title: t.contact.phoneTitle,
      text: t.contact.phoneText,
      value: CLINIC.phoneDisplay,
      href: telLink,
      btn: t.contact.callBtn,
      external: false,
    },
    {
      icon: MessageCircle,
      title: t.contact.whatsappTitle,
      text: t.contact.whatsappText,
      value: CLINIC.phoneDisplay,
      href: whatsappLink(),
      btn: t.contact.whatsappBtn,
      external: true,
    },
    {
      icon: MapPin,
      title: t.contact.addressTitle,
      text: CLINIC.address[lang],
      value: CLINIC.address[lang],
      href: mapsLink,
      btn: t.contact.directionsBtn,
      external: true,
    },
    {
      icon: Clock3,
      title: t.contact.hoursTitle,
      text: t.contact.hoursText,
      value: t.contact.hoursText,
      href: "#hours",
      btn: t.hours.kicker,
      external: false,
    },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.contact.kicker}
          title={
            <>
              {t.contact.title}{" "}
              <span className="text-gradient">{t.contact.titleAccent}</span>
            </>
          }
          subtitle={t.contact.subtitle}
        />

        {/* بطاقات الاتصال */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 100}>
              <div className="glass group flex h-full flex-col rounded-[1.75rem] p-6 transition-transform duration-300 hover:-translate-y-2">
                <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-mint-300 to-turq-500 text-navy-950 shadow-[0_14px_30px_-12px_rgba(45,212,191,0.5)] transition-transform duration-300 group-hover:scale-110">
                  <card.icon className="h-6.5 w-6.5" />
                </span>
                <h3 className="mt-5 text-lg font-black text-white">{card.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-300/85">
                  {card.text}
                </p>
                <a
                  href={card.href}
                  {...(card.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onClick={
                    card.href.startsWith("#")
                      ? (e) => {
                          e.preventDefault();
                          document
                            .getElementById("hours")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      : undefined
                  }
                  className="mt-5 inline-flex items-center gap-2 text-sm font-black text-turq-300 transition-colors hover:text-mint-300"
                >
                  {card.btn}
                  <Navigation className="h-4 w-4 rtl:-scale-x-100" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* الخريطة */}
        <Reveal delay={200}>
          <div className="glass-strong mt-8 overflow-hidden rounded-[2rem] p-2.5">
            <iframe
              title={t.contact.mapTitle}
              src={mapsEmbed}
              className="h-[22rem] w-full rounded-[1.6rem] border-0 sm:h-[26rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
