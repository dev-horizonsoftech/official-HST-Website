import {
  BadgeDollarSign,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChartNoAxesColumnIncreasing,
  CircleHelp,
  Clock,
  Cloud,
  Code,
  Database,
  Handshake,
  Layers,
  MapPin,
  ShieldAlert,
  TestTubeDiagonal,
  UserCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ProofIcon } from "@/content/homeSample";

/** Decorative icons for the proof sections, keyed by meaning (presentation only, no copy). */
export const proofIcons: Record<ProofIcon, LucideIcon> = {
  growth: ChartNoAxesColumnIncreasing,
  people: UserCheck,
  handshake: Handshake,
  money: BadgeDollarSign,
  calendar: CalendarDays,
  pay: BadgeDollarSign,
};

export const resourceIcons: Record<"faq" | "shield", LucideIcon> = {
  faq: CircleHelp,
  shield: ShieldAlert,
};

export const metaIcons = { location: MapPin, engagement: BriefcaseBusiness, duration: Clock } as const;

const skillIconBySlug: Record<string, LucideIcon> = {
  "software-development": Code,
  "data-analytics": Database,
  "erp-enterprise-platforms": Layers,
  "engineering-tools": Wrench,
  "cloud-infrastructure": Cloud,
  "qa-testing": TestTubeDiagonal,
  "project-business-analysis": BriefcaseBusiness,
};

/** The small icon in each skill selector card; a neutral icon for an unknown slug. */
export function skillIcon(slug: string): LucideIcon {
  return skillIconBySlug[slug] ?? Layers;
}

export const CheckIcon = Check;

/** The reference's five 9px green rating dots. Decorative. */
export function ProofDots({ size = 9 }: { size?: 7 | 9 }) {
  return (
    <span aria-hidden="true" className="flex items-center gap-1.25">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="shrink-0 rounded-full bg-green" style={{ width: size, height: size }} />
      ))}
    </span>
  );
}

/** Neutral initial in a circle, in place of a portrait (no invented faces). Decorative. */
export function ProofInitial({ name, size = 45, tone = "cream" }: { name: string; size?: 21 | 45; tone?: "cream" | "glass" }) {
  return (
    <span
      aria-hidden="true"
      className={
        tone === "cream"
          ? "inline-flex shrink-0 items-center justify-center rounded-full bg-cream text-small text-ink"
          : "inline-flex shrink-0 items-center justify-center rounded-full bg-glass text-small text-tile shadow-ring-glass"
      }
      style={{ width: size, height: size, fontSize: size < 30 ? 10 : undefined }}
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
