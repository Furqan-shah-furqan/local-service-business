import { MessageCircle, Phone } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { phoneHref, whatsappHref } from "@/lib/contact";

export function FinalCTA() {
  const { business } = useBusiness();

  return (
    <section className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[26px] bg-[var(--accent)] px-6 py-12 text-center shadow-2xl shadow-slate-900/15 sm:px-10 sm:py-16 lg:px-16">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">{business.copy.finalCta.eyebrow}</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
          {business.copy.finalCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
          {business.copy.finalCta.description}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHref(business.whatsapp, `Hello ${business.name}, I need professional service at my location.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-extrabold text-[var(--accent)] shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
          >
            <MessageCircle className="size-5" />
            {business.copy.finalCta.whatsapp}
          </a>
          <a
            href={phoneHref(business.phone)}
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-slate-950/20 px-6 py-3 text-sm font-extrabold text-white ring-1 ring-white/30 transition hover:-translate-y-0.5 hover:bg-slate-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Phone className="size-5" />
            {business.labels.callNow}
          </a>
        </div>
      </div>
    </section>
  );
}
