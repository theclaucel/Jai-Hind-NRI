import React from "react";
import {
  AlertTriangle,
  Box,
  Briefcase,
  Building2,
  Calculator,
  Camera,
  ClipboardCheck,
  Eye,
  FileCheck,
  Hammer,
  Handshake,
  HardHat,
  HelpCircle,
  Home,
  IndianRupee,
  KeyRound,
  Landmark,
  Layers,
  ListChecks,
  Map as MapIcon,
  Mountain,
  PackageCheck,
  Paintbrush,
  PencilRuler,
  Ruler,
  Settings,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Warehouse,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

// Only the icons named in data.ts are imported, so pages do not ship the whole icon library.
// When a new iconName is added to data.ts, add it here too.
const ICONS: Record<string, LucideIcon> = {
  AlertTriangle,
  Box,
  Briefcase,
  Building2,
  Calculator,
  Camera,
  ClipboardCheck,
  Eye,
  FileCheck,
  Hammer,
  Handshake,
  HardHat,
  Home,
  IndianRupee,
  KeyRound,
  Landmark,
  Layers,
  ListChecks,
  Map: MapIcon,
  Mountain,
  PackageCheck,
  Paintbrush,
  PencilRuler,
  Ruler,
  Settings,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Warehouse,
  Waves,
  Wrench,
  Zap,
};

export default function Icon({ name, className = "", size = 24 }: IconProps) {
  // Return a default fallback icon in case of missing mapping
  const NamedIcon = ICONS[name] ?? HelpCircle;

  return <NamedIcon className={className} size={size} />;
}
