"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { business as defaultBusiness, DEMO_MODE, type BusinessData } from "@/data/business";

export type DemoSettings = Pick<
  BusinessData,
  "name" | "category" | "phone" | "whatsapp" | "accentColor"
>;

type BusinessContextValue = {
  business: BusinessData;
  demoSettings: DemoSettings;
  updateDemoSettings: (updates: Partial<DemoSettings>) => void;
  resetDemoSettings: () => void;
};

const STORAGE_KEY = "local-service-demo-settings";

const BusinessContext = createContext<BusinessContextValue | null>(null);

function makeInitialSettings(): DemoSettings {
  return {
    name: defaultBusiness.name,
    category: defaultBusiness.category,
    phone: defaultBusiness.phone,
    whatsapp: defaultBusiness.whatsapp,
    accentColor: defaultBusiness.accentColor,
  };
}

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [demoSettings, setDemoSettings] = useState<DemoSettings>(makeInitialSettings);

  useEffect(() => {
    if (!DEMO_MODE) return;

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<DemoSettings>;
        queueMicrotask(() => {
          setDemoSettings((current) => ({ ...current, ...parsed }));
        });
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", demoSettings.accentColor);
    document.documentElement.style.setProperty(
      "--accent-soft",
      `color-mix(in srgb, ${demoSettings.accentColor} 12%, white)`,
    );

    if (DEMO_MODE) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(demoSettings));
    }
  }, [demoSettings]);

  const business = useMemo<BusinessData>(() => {
    const generatedInitials = demoSettings.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");

    return {
      ...defaultBusiness,
      ...demoSettings,
      initials: generatedInitials || defaultBusiness.initials,
    };
  }, [demoSettings]);

  function updateDemoSettings(updates: Partial<DemoSettings>) {
    setDemoSettings((current) => ({ ...current, ...updates }));
  }

  function resetDemoSettings() {
    const defaults = makeInitialSettings();
    setDemoSettings(defaults);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <BusinessContext.Provider
      value={{ business, demoSettings, updateDemoSettings, resetDemoSettings }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error("useBusiness must be used inside BusinessProvider");
  }
  return context;
}
