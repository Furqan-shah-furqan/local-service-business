"use client";

import { useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { phoneHref, whatsappHref } from "@/lib/contact";

const navHrefs = ["#home", "#services", "#about", "#work", "#reviews", "#faq", "#contact"];


export function Header() {
  const { business } = useBusiness();
  const [open, setOpen] = useState(false);
  const navItems = business.labels.navigation.map((label, index) => ({
    label,
    href: navHrefs[index] ?? "#home",
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="page-container flex h-18 items-center justify-between gap-4">
        <a href="#home" className="group flex min-w-0 items-center gap-3" aria-label={`${business.name} home`}>
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[var(--accent)] text-sm font-black tracking-wide text-white shadow-lg shadow-slate-900/10 transition-transform group-hover:-translate-y-0.5">
            {business.initials}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-extrabold text-slate-950 sm:text-base">
              {business.name}
            </span>
            <span className="hidden truncate text-xs font-medium text-slate-500 sm:block">
              {business.category}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={phoneHref(business.phone)}
            className="hidden size-11 place-items-center rounded-2xl bg-slate-100 text-slate-800 transition hover:bg-slate-200 sm:grid lg:hidden"
            aria-label={`Call ${business.phone}`}
          >
            <Phone className="size-5" />
          </a>
          <a
            href={whatsappHref(
              business.whatsapp,
              `Hello ${business.name}, I would like to book a service.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 sm:flex"
          >
            <MessageCircle className="size-4" />
            <span className="hidden xl:inline">{business.labels.bookWhatsApp}</span>
            <span className="xl:hidden">{business.labels.bookWhatsApp}</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="grid size-11 place-items-center rounded-2xl bg-slate-100 text-slate-900 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-slate-200 bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="page-container grid gap-1 py-4" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-3">
            <a
              href={phoneHref(business.phone)}
              className="button-secondary justify-center"
              onClick={() => setOpen(false)}
            >
              <Phone className="size-4" />
              {business.labels.callNow}
            </a>
            <a
              href={whatsappHref(business.whatsapp, `Hello ${business.name}, I need a service.`)}
              target="_blank"
              rel="noreferrer"
              className="button-primary justify-center"
              onClick={() => setOpen(false)}
            >
              <MessageCircle className="size-4" />
              {business.labels.bookWhatsApp}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
