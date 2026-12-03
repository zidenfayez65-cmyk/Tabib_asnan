import { Sparkle } from "lucide-react";
import { useLang } from "../i18n";

export default function Marquee() {
  const { t } = useLang();
  const items = [...t.marquee, ...t.marquee];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/8 bg-navy-900/50 py-5"
    >
      <div className="marquee-track items-center gap-8 pe-8">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-8 text-sm font-black tracking-wide text-slate-300/80"
          >
            {item}
            <Sparkle className="h-4 w-4 text-turq-400" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-navy-950 to-transparent rtl:bg-gradient-to-l" />
      <div className="pointer-events-none absolute inset-y-0 end-0 w-24 bg-gradient-to-l from-navy-950 to-transparent rtl:bg-gradient-to-r" />
    </div>
  );
}
