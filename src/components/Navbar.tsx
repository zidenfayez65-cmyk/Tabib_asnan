import { useEffect, useState } from "react";
import { CalendarCheck, Languages, Menu, MessageCircle, X } from "lucide-react";
import { useLang } from "../i18n";
import { CLINIC, whatsappLink } from "../config";
import { LogoMark } from "./icons";
import { cn } from "../utils/cn";

const LINKS = [
  { id: "home", key: "home" },
  { id: "services", key: "services" },
  { id: "gallery", key: "gallery" },
  { id: "testimonials", key: "testimonials" },
  { id: "hours", key: "hours" },
  { id: "contact", key: "contact" },
] as const;

export default function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  /* تأثير زجاجي عند التمرير */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* تتبّع القسم الظاهر حالياً */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-navy-950/80 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* الشعار */}
        <button
          onClick={() => go("home")}
          className="group flex items-center gap-3 text-start"
          aria-label={CLINIC.name[lang]}
        >
          <span className="transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105">
            <LogoMark className="h-11 w-11 drop-shadow-[0_8px_20px_rgba(45,212,191,0.35)]" />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-black text-white sm:text-base">
              {CLINIC.shortName[lang]}
            </span>
            <span className="block text-[0.68rem] font-bold tracking-wide text-turq-300/90">
              {lang === "ar" ? "لطب الأسنان" : "Dentaire"}
            </span>
          </span>
        </button>

        {/* روابط سطح المكتب */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={cn(
                "nav-link text-[0.95rem] font-bold transition-colors",
                active === link.id
                  ? "active text-white"
                  : "text-slate-300/85 hover:text-white"
              )}
            >
              {t.nav[link.key as keyof typeof t.nav]}
            </button>
          ))}
        </nav>

        {/* إجراءات */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* مبدّل اللغة */}
          <button
            onClick={toggleLang}
            className="btn-ghost flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-bold text-slate-100 backdrop-blur-md"
            aria-label={`Switch language / تغيير اللغة`}
          >
            <Languages className="h-4 w-4 text-turq-300" />
            <span className="hidden sm:inline">{t.otherLangName}</span>
            <span className="sm:hidden">{lang === "ar" ? "FR" : "ع"}</span>
          </button>

          {/* زر الحجز */}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-black text-navy-950 md:inline-flex"
          >
            <MessageCircle className="h-4.5 w-4.5" />
            {t.nav.bookNow}
          </a>

          {/* زر الجوال */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الجوال */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-500 lg:hidden",
          open ? "max-h-[26rem] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav
          className="glass-strong mx-4 mb-4 rounded-3xl p-4"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => go(link.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl px-4 py-3 text-start font-bold transition-colors",
                    active === link.id
                      ? "bg-turq-400/15 text-turq-300"
                      : "text-slate-200 hover:bg-white/5"
                  )}
                >
                  {t.nav[link.key as keyof typeof t.nav]}
                </button>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-3 flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-black text-navy-950"
          >
            <CalendarCheck className="h-5 w-5" />
            {t.nav.bookNow}
          </a>
        </nav>
      </div>
    </header>
  );
}
