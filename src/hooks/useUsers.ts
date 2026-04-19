import { useState, useEffect, useCallback } from 'react'
import apiClient from '../lib/axios'
import type { AppUser, CreateUserBody } from '../types/users'
import type { ApiSuccess } from '../types/api'

export function useUsers() {
  const [users, setUsers] = useState<AppUser[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await apiClient.get<ApiSuccess<{ users: AppUser[] }>>('/api/v1/users')
      setUsers(res.data.data.users)
    } catch {
      setError('Failed to load users')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchUsers()
  }, [fetchUsers])

  const createUser = useCallback(async (body: CreateUserBody): Promise<AppUser | null> => {
    try {
      const res = await apiClient.post<ApiSuccess<{ user: AppUser }>>('/api/v1/users', body)
      const user = res.data.data.user
      setUsers((prev) => [user, ...prev])
      return user
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to create user'
      throw new Error(msg)
    }
  }, [])

  const deleteUser = useCallback(async (id: string): Promise<void> => {
    try {
      await apiClient.delete(`/api/v1/users/${id}`)
      setUsers((prev) => prev.filter((u) => u.id !== id))
    } catch {
      throw new Error('Failed to delete user')
    }
  }, [])

  return { users, loading, error, createUser, deleteUser, refetch: fetchUsers }
}
