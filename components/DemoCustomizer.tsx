"use client";

import { useState, type ReactNode } from "react";
import { RotateCcw, Settings2, X } from "lucide-react";
import { DEMO_MODE } from "@/data/business";
import { useBusiness } from "@/components/BusinessContext";

export function DemoCustomizer() {
  const { demoSettings, updateDemoSettings, resetDemoSettings } = useBusiness();
  const [open, setOpen] = useState(false);

  if (!DEMO_MODE) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed right-4 top-24 z-40 hidden items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-extrabold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 sm:flex"
        aria-label="Open demo settings"
      >
        <Settings2 className="size-4" />
        Demo Settings
      </button>

      {open ? (
        <div className="fixed inset-0 z-[90] flex justify-end bg-slate-950/35 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Demo settings">
          <button className="absolute inset-0 cursor-default" aria-label="Close demo settings" onClick={() => setOpen(false)} />
          <aside className="relative h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-[var(--accent)]">Developer preview</p>
                <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-slate-950">Demo Settings</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">Changes are stored only in this browser and do not require a backend.</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                aria-label="Close demo settings"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-8 grid gap-5">
              <SettingsField label="Business name">
                <input
                  className="form-control"
                  value={demoSettings.name}
                  onChange={(event) => updateDemoSettings({ name: event.target.value })}
                />
              </SettingsField>
              <SettingsField label="Business category">
                <input
                  className="form-control"
                  value={demoSettings.category}
                  onChange={(event) => updateDemoSettings({ category: event.target.value })}
                />
              </SettingsField>
              <SettingsField label="Phone number">
                <input
                  className="form-control"
                  inputMode="tel"
                  value={demoSettings.phone}
                  onChange={(event) => updateDemoSettings({ phone: event.target.value })}
                />
              </SettingsField>
              <SettingsField label="WhatsApp number (country code, digits only)">
                <input
                  className="form-control"
                  inputMode="tel"
                  value={demoSettings.whatsapp}
                  onChange={(event) => updateDemoSettings({ whatsapp: event.target.value.replace(/\D/g, "") })}
                />
              </SettingsField>
              <SettingsField label="Accent colour">
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
                  <input
                    type="color"
                    className="size-12 cursor-pointer rounded-xl border-0 bg-transparent p-0"
                    value={demoSettings.accentColor}
                    onChange={(event) => updateDemoSettings({ accentColor: event.target.value })}
                    aria-label="Choose accent colour"
                  />
                  <input
                    className="min-w-0 flex-1 bg-transparent text-sm font-bold uppercase text-slate-700 outline-none"
                    value={demoSettings.accentColor}
                    onChange={(event) => {
                      const value = event.target.value;
                      if (/^#[0-9a-fA-F]{0,6}$/.test(value)) {
                        updateDemoSettings({ accentColor: value });
                      }
                    }}
                    maxLength={7}
                    aria-label="Accent colour hex value"
                  />
                </div>
              </SettingsField>
            </div>

            <div className="mt-8 rounded-2xl bg-amber-50 p-4 text-sm font-semibold leading-6 text-amber-900 ring-1 ring-amber-200">
              Set <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">DEMO_MODE = false</code> in <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">data/business.ts</code> before deploying a final client website.
            </div>

            <button
              type="button"
              onClick={resetDemoSettings}
              className="button-secondary mt-6 w-full justify-center"
            >
              <RotateCcw className="size-4" />
              Reset demo values
            </button>
          </aside>
        </div>
      ) : null}
    </>
  );
}

function SettingsField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-extrabold text-slate-800">
      {label}
      {children}
    </label>
  );
}
