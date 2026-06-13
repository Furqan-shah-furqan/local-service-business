import { useBusiness } from "@/components/BusinessContext";
import { trustIcons } from "@/components/icons";

export function TrustBar() {
  const { business } = useBusiness();

  return (
    <section aria-label="Why customers trust us" className="pb-8 sm:pb-12">
      <div className="page-container">
        <div className="grid overflow-hidden rounded-[22px] bg-slate-950 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {business.trustBar.map((item, index) => {
            const Icon = trustIcons[item.icon];
            return (
              <div
                key={item.title}
                className={`flex gap-4 p-5 sm:p-6 ${
                  index > 0 ? "border-t border-white/10 sm:border-t-0 sm:border-l" : ""
                } ${index === 2 ? "sm:border-l-0 lg:border-l" : ""}`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-white">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-white/60">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
