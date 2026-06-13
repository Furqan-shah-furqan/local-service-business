import { LocateFixed, MapPin, MessageCircle, Navigation } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { whatsappHref } from "@/lib/contact";

export function ServiceArea() {
  const { business } = useBusiness();

  return (
    <section className="section-spacing bg-slate-50">
      <div className="page-container grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">{business.copy.serviceArea.eyebrow}</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
            {business.copy.serviceArea.titlePrefix} {business.city}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            {business.copy.serviceArea.description}
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {business.serviceAreas.map((area) => (
              <div key={area} className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-700 ring-1 ring-slate-200/70">
                <MapPin className="size-4 shrink-0 text-[var(--accent)]" />
                {area}
              </div>
            ))}
          </div>
          <a
            href={whatsappHref(
              business.whatsapp,
              `Hello ${business.name}, please check service availability for my location in ${business.city}.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="button-primary mt-8 w-fit"
          >
            <MessageCircle className="size-5" />
            {business.labels.checkAvailability}
          </a>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-[24px] bg-[#e7efe9] shadow-xl shadow-slate-900/8 ring-1 ring-slate-200">
          <div className="absolute inset-0 opacity-80 map-grid" />
          <div className="absolute left-[12%] top-[22%] h-2 w-[70%] -rotate-6 rounded-full bg-white/90 shadow-sm" />
          <div className="absolute left-[18%] top-[56%] h-2 w-[68%] rotate-8 rounded-full bg-white/90 shadow-sm" />
          <div className="absolute left-[42%] top-[10%] h-[76%] w-2 rotate-12 rounded-full bg-white/90 shadow-sm" />
          <div className="absolute left-[68%] top-[8%] h-[80%] w-2 -rotate-8 rounded-full bg-white/90 shadow-sm" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="relative grid size-20 place-items-center rounded-full bg-[var(--accent)] text-white shadow-2xl ring-8 ring-white/80">
              <MapPin className="size-9" fill="currentColor" />
              <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[var(--accent)] opacity-20 motion-reduce:animate-none" />
            </span>
          </div>
          <div className="absolute left-6 top-6 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <LocateFixed className="size-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-slate-950">{business.copy.serviceArea.mapTitle}</p>
                <p className="text-xs font-semibold text-slate-500">{business.copy.serviceArea.mapSubtitle}</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-6 right-6 rounded-2xl bg-slate-950 p-4 text-white shadow-lg">
            <Navigation className="size-5 text-white/70" />
            <p className="mt-2 text-sm font-extrabold">{business.city}</p>
            <p className="mt-1 text-xs text-white/60">{business.copy.serviceArea.mapLocationLabel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
