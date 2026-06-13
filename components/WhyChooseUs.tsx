import Image from "next/image";
import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { whatsappHref } from "@/lib/contact";

export function WhyChooseUs() {
  const { business } = useBusiness();

  return (
    <section id="about" className="section-spacing bg-slate-50">
      <div className="page-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/3.5] overflow-hidden rounded-[24px] bg-slate-200 shadow-2xl shadow-slate-900/10">
            <Image
              src={business.whyChooseImage}
              alt="Technician repairing cooling and appliance equipment"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
              style={{ objectPosition: "center 48%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-4 rounded-[18px] bg-white p-5 shadow-xl ring-1 ring-slate-200 sm:left-10 sm:right-auto sm:max-w-sm">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <ShieldCheck className="size-6" />
            </span>
            <div>
              <p className="font-extrabold text-slate-950">{business.copy.whyChoose.trustCardTitle}</p>
              <p className="mt-1 text-sm leading-5 text-slate-500">{business.copy.whyChoose.trustCardDescription}</p>
            </div>
          </div>
        </div>

        <div className="pt-7 lg:pt-0">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">{business.copy.whyChoose.eyebrow}</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
            {business.copy.whyChoose.title}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">{business.copy.whyChoose.description}</p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {business.reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span className="text-sm font-bold leading-6 text-slate-700">{reason}</span>
              </li>
            ))}
          </ul>

          <a
            href={whatsappHref(
              business.whatsapp,
              `Hello ${business.name}, I would like to check service availability in my area.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="button-primary mt-8"
          >
            <MessageCircle className="size-5" />
            {business.copy.whyChoose.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
