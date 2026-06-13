import { ArrowUpRight } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { serviceIcons } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { whatsappHref } from "@/lib/contact";

export function Services() {
  const { business } = useBusiness();

  return (
    <section id="services" className="section-spacing bg-white">
      <div className="page-container">
        <SectionHeading
          eyebrow={business.copy.services.eyebrow}
          title={business.copy.services.title}
          description={business.copy.services.description}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {business.services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article
                key={service.title}
                className="group rounded-[20px] bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-slate-900/8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-13 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] transition group-hover:bg-[var(--accent)] group-hover:text-white">
                    <Icon className="size-6" />
                  </span>
                  <ArrowUpRight className="size-5 text-slate-300 transition group-hover:text-[var(--accent)]" />
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-slate-950">{service.title}</h3>
                <p className="mt-3 min-h-18 text-sm leading-6 text-slate-600">{service.description}</p>
                <a
                  href={whatsappHref(
                    business.whatsapp,
                    `Hello ${business.name}, I would like a quote for ${service.title}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4"
                >
                  {business.labels.getQuote}
                  <ArrowUpRight className="size-4" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
