import {
  Armchair,
  Camera,
  DoorOpen,
  Fuel,
  Gauge,
  IdCard,
  Package,
  Radar,
  Ruler,
  ShieldCheck,
  Smartphone,
  Snowflake,
  Users,
  Weight,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/vehicles";

export const featureIcons: Record<IconName, LucideIcon> = {
  box: Package,
  doors: DoorOpen,
  engine: Gauge,
  phone: Smartphone,
  camera: Camera,
  snow: Snowflake,
  users: Users,
  license: IdCard,
  shield: ShieldCheck,
  weight: Weight,
  ruler: Ruler,
  fuel: Fuel,
  sensor: Radar,
  seat: Armchair,
};

type P = { className?: string };

export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
  </svg>
);

export const TikTokIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M16.6 3c.3 2.2 1.6 3.6 3.8 3.8v3.1c-1.3.1-2.5-.3-3.8-1.1v5.6c0 7-7.6 9.2-10.7 4.2-2-3.2-.8-8.9 5.6-9.1v3.2c-.5.1-1 .2-1.4.4-1.4.5-2.2 1.4-2 3 .4 3 5.9 3.9 5.4-2V3h3.1Z" />
  </svg>
);
