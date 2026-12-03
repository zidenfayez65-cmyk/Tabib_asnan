import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useLang } from "../i18n";
import { GALLERY, type GalleryPhoto } from "../config";
import { Reveal, SectionHeading } from "./ui";
import { cn } from "../utils/cn";

type Filter = "all" | GalleryPhoto["category"];

export default function Gallery() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const photos = useMemo(
    () =>
      filter === "all"
        ? GALLERY
        : GALLERY.filter((p) => p.category === filter),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((cur) =>
        cur === null ? cur : (cur + dir + photos.length) % photos.length
      ),
    [photos.length]
  );

  /* إغلاق بالأسهم وEscape */
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(lang === "ar" ? -1 : 1);
      if (e.key === "ArrowLeft") step(lang === "ar" ? 1 : -1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step, lang]);

  const filters: Filter[] = ["all", "clinic", "treatment", "equipment", "smile"];

  return (
    <section id="gallery" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.gallery.kicker}
          title={
            <>
              {t.gallery.title}{" "}
              <span className="text-gradient">{t.gallery.titleAccent}</span>
            </>
          }
          subtitle={t.gallery.subtitle}
        />

        {/* الفلاتر */}
        <Reveal delay={150}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-sm font-bold transition-all duration-300",
                  filter === f
                    ? "border-turq-400/60 bg-turq-400/15 text-turq-300 shadow-[0_10px_30px_-12px_rgba(45,212,191,0.5)]"
                    : "border-white/12 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                )}
                aria-pressed={filter === f}
              >
                {t.gallery.filters[f]}
              </button>
            ))}
          </div>
        </Reveal>

        {/* الشبكة */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, i) => (
            <Reveal key={photo.src} delay={(i % 4) * 80} scale>
              <button
                onClick={() => setLightbox(i)}
                className="gallery-item group relative block w-full overflow-hidden rounded-3xl border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-turq-400"
                aria-label={t.gallery.captions[photo.category]}
              >
                <img
                  src={photo.src}
                  alt={t.gallery.captions[photo.category]}
                  className="gallery-img aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100"
                />
                <span className="gallery-cap absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-start">
                  <span className="text-sm font-black text-white">
                    {t.gallery.captions[photo.category]}
                  </span>
                  <Expand className="h-4.5 w-4.5 shrink-0 text-turq-300" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-center text-sm text-slate-400/80">{t.gallery.note}</p>
        </Reveal>
      </div>

      {/* عارض الصور */}
      {lightbox !== null && photos[lightbox] && (
        <div
          className="lightbox-backdrop fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-xl"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={close}
            className="btn-ghost absolute top-5 end-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="btn-ghost absolute start-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white sm:start-6"
            aria-label="Previous"
          >
            {lang === "ar" ? <ChevronRight className="h-6 w-6" /> : <ChevronLeft className="h-6 w-6" />}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="btn-ghost absolute end-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white sm:end-6"
            aria-label="Next"
          >
            {lang === "ar" ? <ChevronLeft className="h-6 w-6" /> : <ChevronRight className="h-6 w-6" />}
          </button>

          <figure
            className="lightbox-img max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[lightbox].src}
              alt={t.gallery.captions[photos[lightbox].category]}
              className="max-h-[78vh] w-full rounded-3xl border border-white/15 object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm font-bold text-slate-200">
              {t.gallery.captions[photos[lightbox].category]} — {lightbox + 1} /{" "}
              {photos.length}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
