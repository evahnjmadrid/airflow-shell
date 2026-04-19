import { useState, useEffect, useCallback } from 'react'
import apiClient from '../lib/axios'
import type { Zone, ZoneCreateBody } from '../types/zones'
import type { ApiSuccess } from '../types/api'

export function useZones() {
  const [zones, setZones] = useState<Zone[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchZones = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await apiClient.get<ApiSuccess<Zone[]>>('/api/v1/zones')
      setZones(res.data.data)
    } catch (err) {
      setError('Failed to load zones')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchZones()
  }, [fetchZones])

  const createZone = useCallback(async (body: ZoneCreateBody): Promise<Zone | null> => {
    try {
      const res = await apiClient.post<ApiSuccess<Zone>>('/api/v1/zones', body)
      const zone = res.data.data
      setZones((prev) => [...prev, zone])
      return zone
    } catch (err) {
      console.error('Failed to create zone', err)
      return null
    }
  }, [])

  const deleteZone = useCallback(async (id: string): Promise<boolean> => {
    try {
      await apiClient.delete(`/api/v1/zones/${id}`)
      setZones((prev) => prev.filter((z) => z.id !== id))
      return true
    } catch (err) {
      console.error('Failed to delete zone', err)
      return false
    }
  }, [])

  return { zones, loading, error, createZone, deleteZone, refetch: fetchZones }
}
