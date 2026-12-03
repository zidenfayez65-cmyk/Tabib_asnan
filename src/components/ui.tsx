import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";

/* --------------------------------------------------------------------------
   Reveal — يظهر العنصر بحركة ناعمة عند دخوله منطقة العرض
   Scroll-reveal wrapper with IntersectionObserver
---------------------------------------------------------------------------- */
interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  scale?: boolean;
  as?: "div" | "section" | "span";
}

export function Reveal({
  children,
  className,
  delay = 0,
  scale = false,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as "div";

  return (
    <Tag
      ref={ref}
      className={cn(
        "reveal",
        scale && "reveal-scale",
        visible && "is-visible",
        className
      )}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* --------------------------------------------------------------------------
   SectionHeading — عنوان قسم موحّد مع شارة صغيرة
---------------------------------------------------------------------------- */
interface SectionHeadingProps {
  kicker: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "start";
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-start"
      )}
    >
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-turq-400/25 bg-turq-400/10 px-4 py-1.5 text-sm font-bold text-turq-300">
          <span className="h-1.5 w-1.5 rounded-full bg-turq-400 animate-pulse-soft" />
          {kicker}
        </span>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="mt-5 text-3xl font-black leading-[1.25] text-white sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={180}>
          <p className="mt-4 text-base leading-relaxed text-slate-300/85 sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   TiltCard — بطاقة ثلاثية الأبعاد تتبع حركة المؤشر مع وهج ضوئي
---------------------------------------------------------------------------- */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<CSSProperties>({});

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `rotateY(${px * 14}deg) rotateX(${-py * 14}deg) translateZ(0)`,
      boxShadow:
        "0 34px 70px -22px rgba(0,0,0,0.7), 0 0 0 1px rgba(110,231,200,0.18), inset 0 1px 0 rgba(255,255,255,0.1)",
    });
    el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  };

  const handleLeave = () => {
    setStyle({
      transform: "rotateY(0deg) rotateX(0deg)",
      boxShadow: undefined,
    });
  };

  return (
    <div className="tilt-wrap h-full">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={style}
        className={cn("tilt-card relative h-full", className)}
      >
        <div
          aria-hidden="true"
          className="tilt-glare pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(110,231,200,0.14), transparent 65%)",
          }}
        />
        {children}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Orbs — خلفية ضبابية متحركة
---------------------------------------------------------------------------- */
export function BackgroundOrbs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 start-[-10%] h-[28rem] w-[28rem] rounded-full bg-turq-500/14 blur-[110px] animate-float-slow" />
      <div className="absolute top-1/3 end-[-12%] h-[30rem] w-[30rem] rounded-full bg-sky-glow/12 blur-[120px] animate-float-slower" />
      <div className="absolute bottom-[-15%] start-[25%] h-[24rem] w-[24rem] rounded-full bg-mint-400/10 blur-[100px] animate-float-slow" />
    </div>
  );
}
