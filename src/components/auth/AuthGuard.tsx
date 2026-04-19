import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../../hooks/useAuth'
import type { UserRole } from '../../types/auth'

interface Props {
  children: ReactNode
  allowedRoles: UserRole[]
  redirectTo?: string
}

export function AuthGuard({ children, allowedRoles, redirectTo = '/login' }: Props) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated || !user) {
    return <Navigate to={redirectTo} replace />
  }

  if (!allowedRoles.includes(user.role)) {
    const fallback = user.role === 'driver' ? '/member' : '/admin'
    return <Navigate to={fallback} replace />
  }

  return <>{children}</>
}
