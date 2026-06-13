"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { SectionHeading } from "@/components/SectionHeading";

export function Gallery() {
  const { business } = useBusiness();
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const selectedItem = selected === null ? null : business.gallery[selected];

  return (
    <section id="work" className="section-spacing bg-slate-50">
      <div className="page-container">
        <SectionHeading
          eyebrow={business.copy.gallery.eyebrow}
          title={business.copy.gallery.title}
          description={business.copy.gallery.description}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {business.gallery.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setSelected(index)}
              className="group relative aspect-[4/3] overflow-hidden rounded-[20px] bg-slate-200 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
              aria-label={`Open image: ${item.title}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                className="object-cover transition duration-500 group-hover:brightness-90"
                style={{ objectPosition: item.objectPosition ?? "center" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
              <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow transition group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="size-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-md">{item.category}</span>
                <h3 className="mt-2 text-lg font-extrabold">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setSelected(null);
          }}
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[22px] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-slate-950/80 text-white transition hover:bg-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close image viewer"
              autoFocus
            >
              <X className="size-5" />
            </button>
            <div className="relative aspect-[16/10] bg-slate-100">
              <Image
                src={selectedItem.image}
                alt={selectedItem.alt}
                fill
                sizes="95vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
              <div>
                <p className="text-sm font-bold text-[var(--accent)]">{selectedItem.category}</p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-950">{selectedItem.title}</h3>
              </div>
              <p className="text-sm font-semibold text-slate-500">{business.copy.gallery.modalLabel}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
