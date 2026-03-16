import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Building2,
  DollarSign,
  UserCog,
  BarChart3,
  Bot,
  ClipboardList,
  ShieldCheck,
  MessageSquare,
  Settings,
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
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "People",
    items: [
      { label: "Residents", href: "/residents", icon: Users },
      { label: "Staff & Workforce", href: "/staff", icon: UserCog },
    ],
  },
  {
    label: "Care",
    items: [
      { label: "Clinical", href: "/clinical", icon: Stethoscope },
      { label: "Referrals & Intake", href: "/referrals", icon: ClipboardList },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Property", href: "/property", icon: Building2 },
      { label: "Billing & Revenue", href: "/billing", icon: DollarSign },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
      { label: "AI Command Center", href: "/ai-command-center", icon: Bot },
    ],
  },
  {
    label: "Admin",
    items: [
      { label: "Compliance", href: "/compliance", icon: ShieldCheck },
      { label: "Communications", href: "/communications", icon: MessageSquare },
      { label: "Settings", href: "/settings", icon: Settings },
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
