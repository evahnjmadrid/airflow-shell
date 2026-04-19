export type UserRole = 'admin' | 'manager' | 'driver'

export interface AppUser {
  id: string
  tenant_id: string
  email: string
  role: UserRole
  device_id: string | null
  is_active: boolean
  created_at: string
}

export interface CreateUserBody {
  email: string
  password: string
  role: UserRole
  device_id?: string
}
