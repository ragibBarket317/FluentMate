import { GraduationCap, House, Map as MapIcon, Settings, Trophy, type LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

// The sidebar and mobile nav both read this list. Add new pages here.
export const navigation: NavItem[] = [
  { label: "Home", href: "/", icon: House },
  { label: "Learn", href: "/learn", icon: MapIcon },
  { label: "Awards", href: "/awards", icon: Trophy },
  { label: "Report cards", href: "/report-cards", icon: GraduationCap },
  { label: "Settings", href: "/settings", icon: Settings },
];
