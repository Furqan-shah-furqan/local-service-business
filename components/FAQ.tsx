import { ChevronDown } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { SectionHeading } from "@/components/SectionHeading";

export function FAQ() {
  const { business } = useBusiness();

  return (
    <section id="faq" className="section-spacing bg-white">
      <div className="page-container">
        <SectionHeading
          eyebrow={business.copy.faq.eyebrow}
          title={business.copy.faq.title}
          description={business.copy.faq.description}
        />

        <div className="mx-auto mt-10 max-w-3xl space-y-3 lg:mt-14">
          {business.faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[18px] bg-slate-50 ring-1 ring-slate-200/70 open:bg-white open:shadow-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-base font-extrabold text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] sm:px-6">
                {faq.question}
                <ChevronDown className="size-5 shrink-0 text-slate-400 transition group-open:rotate-180 group-open:text-[var(--accent)]" />
              </summary>
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <p className="border-t border-slate-200 pt-4 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
