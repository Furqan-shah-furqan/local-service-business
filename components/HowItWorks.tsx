import { MessageSquareText, ReceiptText, UserRoundCheck } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { SectionHeading } from "@/components/SectionHeading";

const icons = [MessageSquareText, ReceiptText, UserRoundCheck];

export function HowItWorks() {
  const { business } = useBusiness();

  return (
    <section className="section-spacing bg-white">
      <div className="page-container">
        <SectionHeading
          eyebrow={business.copy.process.eyebrow}
          title={business.copy.process.title}
          description={business.copy.process.description}
        />

        <div className="relative mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3">
          <div className="absolute left-[16.6%] right-[16.6%] top-9 hidden border-t-2 border-dashed border-slate-200 lg:block" />
          {business.process.map((step, index) => {
            const Icon = icons[index];
            return (
              <article key={step.title} className="relative rounded-[20px] bg-slate-50 p-6 text-center ring-1 ring-slate-200/70">
                <div className="relative z-10 mx-auto grid size-18 place-items-center rounded-full bg-[var(--accent)] text-white shadow-lg shadow-slate-900/10">
                  <Icon className="size-7" />
                  <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-white text-xs font-black text-slate-950 ring-1 ring-slate-200">
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-slate-950">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-600">{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
