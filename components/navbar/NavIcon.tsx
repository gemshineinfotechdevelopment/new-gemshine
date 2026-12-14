import {
  BookOpen,
  Compass,
  Cpu,
  FileText,
  Globe,
  Layers,
  Lock,
  Megaphone,
  MessageSquare,
  Network,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { NavIconName } from "@/lib/navigation";

const iconRegistry: Record<NavIconName, LucideIcon> = {
  shieldCheck: ShieldCheck,
  network: Network,
  globe: Globe,
  smartphone: Smartphone,
  megaphone: Megaphone,
  cpu: Cpu,
  layers: Layers,
  lock: Lock,
  compass: Compass,
  fileText: FileText,
  shieldAlert: ShieldAlert,
  bookOpen: BookOpen,
  messageSquare: MessageSquare,
  sparkles: Sparkles,
};

export function NavIcon({
  name,
  className = "h-5 w-5",
}: {
  name: NavIconName;
  className?: string;
}) {
  const Icon = iconRegistry[name];
  return <Icon className={className} aria-hidden />;
}
