import {
  Anchor,
  ArrowRightLeft,
  BadgeCheck,
  BarChart3,
  Building2,
  ClipboardCheck,
  FileText,
  Globe2,
  Handshake,
  Leaf,
  LogIn,
  MapPin,
  Percent,
  Recycle,
  Scale,
  Ship,
  ShieldCheck,
  Sparkles,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";

/**
 * Content refers to icons by name so it stays plain, serialisable data (CMS-friendly).
 * This registry is the only place that maps a name to an actual icon component.
 */
export const icons = {
  anchor: Anchor,
  badge: BadgeCheck,
  chart: BarChart3,
  building: Building2,
  clipboard: ClipboardCheck,
  document: FileText,
  globe: Globe2,
  handshake: Handshake,
  leaf: Leaf,
  login: LogIn,
  pin: MapPin,
  percent: Percent,
  recycle: Recycle,
  scale: Scale,
  ship: Ship,
  shield: ShieldCheck,
  sparkles: Sparkles,
  switch: ArrowRightLeft,
  users: Users,
  waves: Waves,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
