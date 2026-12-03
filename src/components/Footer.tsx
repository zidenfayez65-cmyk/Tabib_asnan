import { Heart, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLang } from "../i18n";
import { CLINIC, mapsLink, telLink, whatsappLink } from "../config";
import { LogoMark } from "./icons";

const NAV_IDS = ["home", "services", "gallery", "testimonials", "hours", "contact"] as const;

export default function Footer() {
  const { t, lang } = useLang();

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-900/40">
      <div
        aria-hidden="true"
        className="absolute -top-24 start-1/3 h-56 w-56 rounded-full bg-turq-500/10 blur-[90px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* عن العيادة */}
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-12 w-12" />
              <span className="leading-tight">
                <span className="block font-black text-white">
                  {CLINIC.shortName[lang]}
                </span>
                <span className="block text-xs font-bold text-turq-300/90">
                  {lang === "ar" ? "لطب الأسنان" : "Dentaire"}
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-300/85">
              {t.footer.about}
            </p>
          </div>

          {/* روابط سريعة */}
          <nav aria-label="Footer">
            <h3 className="font-black text-white">{t.footer.quickLinks}</h3>
            <ul className="mt-5 space-y-3">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <button
                    onClick={() => go(id)}
                    className="text-sm font-bold text-slate-300/85 transition-colors hover:text-turq-300"
                  >
                    {t.nav[id as keyof typeof t.nav]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* الخدمات */}
          <div>
            <h3 className="font-black text-white">{t.footer.servicesTitle}</h3>
            <ul className="mt-5 space-y-3">
              {t.services.list.map((s) => (
                <li key={s.title}>
                  <button
                    onClick={() => go("services")}
                    className="text-sm font-bold text-slate-300/85 transition-colors hover:text-turq-300"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* تواصل */}
          <div>
            <h3 className="font-black text-white">{t.footer.contactTitle}</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={telLink}
                  className="flex items-center gap-3 font-bold text-slate-300/85 transition-colors hover:text-turq-300"
                >
                  <Phone className="h-4.5 w-4.5 shrink-0 text-turq-300" />
                  <span dir="ltr">{CLINIC.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-bold text-slate-300/85 transition-colors hover:text-turq-300"
                >
                  <MessageCircle className="h-4.5 w-4.5 shrink-0 text-turq-300" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 font-bold text-slate-300/85 transition-colors hover:text-turq-300"
                >
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-turq-300" />
                  {CLINIC.address[lang]}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* حقوق */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-400/85 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CLINIC.name[lang]} — {t.footer.rights}
          </p>
          <p className="flex items-center gap-2 font-bold">
            <Heart className="h-4 w-4 fill-turq-400 text-turq-400" />
            {t.footer.madeWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
