import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SiteShell } from "../components/site-shell";
import type { GalleryImage } from "../lib/blog";

export function GalleryPage({ images, isLoading }: { images: GalleryImage[]; isLoading: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : images[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return <SiteShell><main className="pt-20">
    <section className="bg-night text-cream"><div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <p className="eyebrow text-cyan">Gallery</p>
      <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-extrabold leading-none">Moments from the field.</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">Photos of the communities, activities and people at the heart of Elikia Afrika.</p>
    </div></section>
    <section className="bg-cream"><div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
      {isLoading && <p className="text-night/60">Loading photos…</p>}
      {!isLoading && images.length === 0 && <p className="text-night/60">No photos available yet.</p>}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((img, i) => (
          <button key={img.id} type="button" onClick={() => setOpen(i)} className="mb-4 block w-full overflow-hidden rounded-lg break-inside-avoid focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan" aria-label={`Open photo: ${img.alt}`}>
            <img src={img.src} alt={img.alt} loading="lazy" className="w-full transition-transform duration-500 hover:scale-105" />
          </button>
        ))}
      </div>
    </div></section>
    {current && open !== null && (
      <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[60] flex items-center justify-center bg-night/95 p-4" onClick={() => setOpen(null)}>
        <img src={current.full} alt={current.alt} className="max-h-[85vh] max-w-full rounded-md object-contain" onClick={(e) => e.stopPropagation()} />
        <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cyan hover:text-night"><X /></button>
        <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cyan hover:text-night"><ChevronLeft /></button>
        <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cyan hover:text-night"><ChevronRight /></button>
      </div>
    )}
  </main></SiteShell>;
}
