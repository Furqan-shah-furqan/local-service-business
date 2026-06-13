import Image from "next/image";
import {
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Wrench,
} from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { phoneHref, whatsappHref } from "@/lib/contact";

export function Hero() {
  const { business } = useBusiness();

  return (
    <section id="home" className="relative overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_72%)] py-10 sm:py-14 lg:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-96 bg-[radial-gradient(circle_at_75%_10%,var(--accent-soft),transparent_52%)]" />
      <div className="page-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-slate-200">
            <span className="grid size-7 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              <Wrench className="size-4" />
            </span>
            {business.trustBadge}
          </div>

          <h1 className="max-w-3xl text-balance text-4xl font-black leading-[1.05] tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-6xl xl:text-7xl">
            {business.copy.hero.titlePrefix} <span className="text-[var(--accent)]">{business.heroServiceType}</span> {business.copy.hero.titleSuffix}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600 sm:text-xl">
            {business.description}
          </p>

          <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-slate-600">
            <MapPin className="size-4 text-[var(--accent)]" />
            {business.copy.hero.servingPrefix} {business.city}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref(
                business.whatsapp,
                `Hello ${business.name}, I would like to book ${business.category}.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="button-primary justify-center sm:justify-start"
            >
              <MessageCircle className="size-5" />
              {business.labels.bookWhatsApp}
            </a>
            <a href={phoneHref(business.phone)} className="button-secondary justify-center sm:justify-start">
              <Phone className="size-5" />
              {business.labels.callNow}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label="Service benefits">
            {business.trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className="grid size-6 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
          <div className="relative aspect-[4/4.45] overflow-hidden rounded-[28px] bg-slate-100 shadow-[0_30px_80px_rgba(15,23,42,0.18)] sm:aspect-[5/4.6] lg:aspect-[4/4.6]">
            <Image
              src={business.heroImage}
              alt="Professional technician servicing an air conditioning system"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
              style={{ objectPosition: "center 52%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-slate-950/75 p-5 text-white backdrop-blur-md sm:pr-40">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">{business.copy.hero.imageKicker}</p>
              <p className="mt-2 text-lg font-extrabold leading-6 sm:text-xl">{business.tagline}</p>
            </div>
          </div>

          <div className="absolute -left-3 top-8 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-200 sm:-left-7 sm:top-12">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-amber-50 text-amber-500">
                <Star className="size-5 fill-current" />
              </span>
              <div>
                <p className="text-lg font-black text-slate-950">4.9</p>
                <p className="text-xs font-semibold text-slate-500">{business.copy.hero.ratingLabel}</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-2 top-1/3 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-200 sm:-right-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Clock3 className="size-5" />
              </span>
              <div>
                <p className="text-sm font-black text-slate-950">{business.copy.hero.availabilityTitle}</p>
                <p className="text-xs font-semibold text-slate-500">{business.copy.hero.availabilitySubtitle}</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 right-8 rounded-2xl bg-[var(--accent)] px-5 py-4 text-white shadow-xl sm:right-14">
            <p className="text-2xl font-black">500+</p>
            <p className="text-xs font-bold text-white/75">{business.copy.hero.jobsLabel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
