import { useState, useEffect, useRef } from 'react'
import apiClient from '../lib/axios'
import { useAuthStore } from '../store/authStore'
import { getDeviceId } from '../utils/deviceId'

const MIN_PING_INTERVAL_MS = 5_000

interface PingState {
  active: boolean
  lastPingAt: string | null
  error: string | null
  permissionDenied: boolean
}

export function usePingLoop() {
  const user = useAuthStore((s) => s.user)
  const [state, setState] = useState<PingState>({
    active: false,
    lastPingAt: null,
    error: null,
    permissionDenied: false,
  })

  const lastPingTimeRef = useRef<number>(0)
  const watchIdRef = useRef<number | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) {
      setState((s) => ({ ...s, error: 'Geolocation not supported on this device' }))
      return
    }

    const deviceId = user?.device_id ?? getDeviceId()

    const sendPing = async (position: GeolocationPosition) => {
      const now = Date.now()
      if (now - lastPingTimeRef.current < MIN_PING_INTERVAL_MS) return
      lastPingTimeRef.current = now

      const { latitude, longitude, speed, heading, accuracy } = position.coords

      try {
        await apiClient.post('/api/v1/ping', {
          device_id: deviceId,
          lat: latitude,
          lng: longitude,
          speed_kmh: speed != null ? speed * 3.6 : null,
          heading: heading ?? null,
          accuracy: accuracy ?? null,
          recorded_at: new Date().toISOString(),
        })
        setState((s) => ({
          ...s,
          active: true,
          lastPingAt: new Date().toISOString(),
          error: null,
        }))
      } catch (err) {
        console.error('Ping failed', err)
        setState((s) => ({ ...s, error: 'Ping failed — check connection' }))
      }
    }

    const onError = (err: GeolocationPositionError) => {
      if (err.code === err.PERMISSION_DENIED) {
        setState((s) => ({ ...s, permissionDenied: true, active: false }))
      } else {
        setState((s) => ({ ...s, error: err.message, active: false }))
      }
    }

    watchIdRef.current = navigator.geolocation.watchPosition(sendPing, onError, {
      enableHighAccuracy: true,
      maximumAge: 10_000,
      timeout: 15_000,
    })

    setState((s) => ({ ...s, active: true }))

    return () => {
      if (watchIdRef.current != null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
        watchIdRef.current = null
      }
      setState((s) => ({ ...s, active: false }))
    }
  }, [user?.device_id]) // re-run if device_id assigned post-login

  return state
}
