import {
  AirVent,
  BadgeCheck,
  Clock3,
  Gauge,
  HandHeart,
  Refrigerator,
  ShieldCheck,
  Siren,
  Sparkles,
  WalletCards,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/data/business";

export const serviceIcons: Record<ServiceIconName, LucideIcon> = {
  "air-vent": AirVent,
  wrench: Wrench,
  sparkles: Sparkles,
  refrigerator: Refrigerator,
  gauge: Gauge,
  siren: Siren,
};

export const trustIcons: Record<string, LucideIcon> = {
  clock: Clock3,
  "badge-check": BadgeCheck,
  wallet: WalletCards,
  "heart-handshake": HandHeart,
  shield: ShieldCheck,
};
