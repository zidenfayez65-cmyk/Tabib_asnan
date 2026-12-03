import { MessageCircle } from "lucide-react";
import { LanguageProvider, useLang } from "./i18n";
import { whatsappLink } from "./config";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import WorkingHours from "./components/WorkingHours";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { BackgroundOrbs } from "./components/ui";

/* زر واتساب العائم */
function FloatingWhatsApp() {
  const { t } = useLang();
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat}
      className="group fixed bottom-6 end-6 z-[70] flex items-center gap-3"
    >
      <span className="glass-strong hidden rounded-full px-4 py-2 text-sm font-bold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 sm:block">
        {t.whatsappFloat}
      </span>
      <span className="relative flex h-15 w-15 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_18px_40px_-10px_rgba(37,211,102,0.6)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/30" />
        <MessageCircle className="relative h-7 w-7 fill-current" />
      </span>
    </a>
  );
}

function Site() {
  const { t } = useLang();
  return (
    <div className="relative min-h-screen bg-navy-950 text-slate-100">
      <BackgroundOrbs />
      <a
        href="#booking"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-turq-400 focus:px-5 focus:py-2.5 focus:font-black focus:text-navy-950"
      >
        {t.nav.bookNow}
      </a>

      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <WorkingHours />
        <Booking />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
