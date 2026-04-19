export type UserRole = 'admin' | 'manager' | 'driver'

export interface AuthUser {
  id: string
  email: string
  role: UserRole
  device_id: string | null
  tenant_id: string
  is_active: boolean
}

export interface JwtPayload {
  tenantId: string
  userId: string
  role: UserRole
}
