import {
  Home,
  FileBarChart,
  ListTodo,
  Users,
  Stethoscope,
  Building2,
  UserCog,
  ClipboardList,
  ShieldCheck,
  MessageSquare,
  Settings,
  DollarSign,
  ArrowRightLeft,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  badge?: number
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: "",
    items: [
      { label: "Home",           href: "/dashboard",      icon: Home },
      { label: "Worklist",       href: "/worklist",       icon: ListTodo },
      { label: "Residents",      href: "/residents",      icon: Users },
      { label: "Clinical",       href: "/clinical",       icon: Stethoscope },
      { label: "Staffing",       href: "/staff",          icon: UserCog },
      { label: "Admissions",     href: "/referrals",      icon: ClipboardList },
      { label: "Operations",     href: "/property",       icon: Building2 },
      { label: "Billing",        href: "/billing",        icon: DollarSign },
      { label: "Transitions",    href: "/transitions",    icon: ArrowRightLeft },
      { label: "Dining",         href: "/dining",         icon: UtensilsCrossed },
      { label: "Communications", href: "/communications", icon: MessageSquare },
      { label: "Compliance",     href: "/compliance",     icon: ShieldCheck },
      { label: "Reports",        href: "/reports",        icon: FileBarChart },
      { label: "Settings",       href: "/settings",       icon: Settings },
    ],
  },
]

export const allNavItems = navGroups.flatMap((g) => g.items)

export const chartColors = {
  primary: "var(--color-chart-1)",
  secondary: "var(--color-chart-2)",
  tertiary: "var(--color-chart-3)",
  quaternary: "var(--color-chart-4)",
  quinary: "var(--color-chart-5)",
  green: {
    50: "#ecfdf5",
    100: "#d1fae5",
    200: "#a7f3d0",
    300: "#6ee7b7",
    400: "#34d399",
    500: "#10b981",
    600: "#059669",
    700: "#047857",
    800: "#065f46",
    900: "#064e3b",
  },
}
