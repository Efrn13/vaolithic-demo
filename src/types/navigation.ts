export interface NavItem {
  label: string
  href: string
  icon: string
  badge?: number
  children?: NavItem[]
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export interface BreadcrumbItem {
  label: string
  href: string
}
