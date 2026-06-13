import { useBusiness } from "@/components/BusinessContext";

export function Stats() {
  const { business } = useBusiness();

  return (
    <section aria-label="Business statistics" className="bg-slate-950 py-12 sm:py-16">
      <div className="page-container grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {business.statistics.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl">{stat.value}</p>
            <p className="mt-2 text-sm font-semibold text-white/60 sm:text-base">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
