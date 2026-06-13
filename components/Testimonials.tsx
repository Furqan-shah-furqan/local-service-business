import { Quote, Star } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { SectionHeading } from "@/components/SectionHeading";
import { initials } from "@/lib/contact";

export function Testimonials() {
  const { business } = useBusiness();

  return (
    <section id="reviews" className="section-spacing bg-white">
      <div className="page-container">
        <SectionHeading
          eyebrow={business.copy.testimonials.eyebrow}
          title={business.copy.testimonials.title}
          description={business.copy.testimonials.description}
        />

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3">
          {business.reviews.map((review) => (
            <article key={review.name} className="relative rounded-[20px] bg-slate-50 p-6 ring-1 ring-slate-200/70">
              <Quote className="absolute right-6 top-6 size-9 text-[var(--accent-soft)]" fill="currentColor" />
              <div className="flex gap-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-base leading-7 text-slate-700">“{review.text}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                <span className="grid size-11 place-items-center rounded-full bg-[var(--accent)] text-sm font-black text-white">
                  {initials(review.name)}
                </span>
                <div>
                  <p className="font-extrabold text-slate-950">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl rounded-2xl bg-amber-50 px-5 py-3 text-center text-sm font-semibold leading-6 text-amber-900 ring-1 ring-amber-200">
          {business.copy.testimonials.disclaimer}
        </p>
      </div>
    </section>
  );
}
