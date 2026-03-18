export type UserRole = "executive-director" | "clinical-director"

export interface UserProfile {
  id: string
  name: string
  initials: string
  role: UserRole
  roleLabel: string
}
