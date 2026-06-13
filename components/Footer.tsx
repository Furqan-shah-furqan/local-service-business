import { Camera, CirclePlay, Globe, Mail, MapPin, Phone } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { phoneHref } from "@/lib/contact";

const socialIcons = {
  Facebook: Globe,
  Instagram: Camera,
  YouTube: CirclePlay,
};

const navHrefs = ["#home", "#services", "#about", "#work", "#reviews", "#faq", "#contact"];

export function Footer() {
  const { business } = useBusiness();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 pb-24 pt-14 text-white md:pb-8">
      <div className="page-container grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.15fr]">
        <div>
          <a href="#home" className="inline-flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-[var(--accent)] text-sm font-black text-white">{business.initials}</span>
            <span>
              <span className="block font-extrabold">{business.name}</span>
              <span className="block text-xs text-white/50">{business.category}</span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">{business.description}</p>
          <div className="mt-5 flex gap-2">
            {business.socialLinks.map((social) => {
              const Icon = socialIcons[social.label as keyof typeof socialIcons];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="grid size-10 place-items-center rounded-xl bg-white/8 text-white/70 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label={social.label}
                >
                  {Icon ? <Icon className="size-4" /> : social.label[0]}
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.15em] text-white/50">{business.copy.footer.quickLinks}</h2>
          <ul className="mt-5 space-y-3 text-sm font-semibold text-white/70">
            {business.labels.navigation.map((label, index) => {
              const href = navHrefs[index] ?? "#home";
              return (
                <li key={href}>
                  <a className="transition hover:text-white" href={href}>{label}</a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.15em] text-white/50">{business.copy.footer.services}</h2>
          <ul className="mt-5 space-y-3 text-sm font-semibold text-white/70">
            {business.services.slice(0, 6).map((service) => (
              <li key={service.title}>
                <a className="transition hover:text-white" href="#services">{service.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.15em] text-white/50">{business.copy.footer.contact}</h2>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li>
              <a href={phoneHref(business.phone)} className="flex items-start gap-3 transition hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                {business.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="flex items-start gap-3 transition hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                {business.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
              {business.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="page-container mt-12 border-t border-white/10 pt-6 text-center text-xs leading-6 text-white/45 sm:flex sm:items-center sm:justify-between sm:text-left">
        <p>© {year} {business.name}. {business.copy.footer.copyrightSuffix}</p>
        <p>{business.copy.footer.demoLine}</p>
      </div>
    </footer>
  );
}
