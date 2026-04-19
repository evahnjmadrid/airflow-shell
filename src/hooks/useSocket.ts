import { useState, useEffect } from 'react'
import { getSocket } from '../lib/socket'
import type {
  LogEntry,
  ZoneEnterPayload,
  ZoneExitPayload,
  AssetUpdatePayload,
} from '../types/socket'

const MAX_LOG_ENTRIES = 100

export function useSocket() {
  const [connected, setConnected] = useState(false)
  const [logEntries, setLogEntries] = useState<LogEntry[]>([])
  const [error, setError] = useState<string | null>(null)
  const [assetPositions, setAssetPositions] = useState<Record<string, AssetUpdatePayload>>({})

  useEffect(() => {
    const socket = getSocket()

    const onConnected = () => {
      setConnected(true)
      setError(null)
    }

    const onDisconnect = () => {
      setConnected(false)
    }

    const onConnectError = (err: Error) => {
      setError(err.message)
      setConnected(false)
    }

    const onZoneEnter = (payload: { data: ZoneEnterPayload }) => {
      const entry: LogEntry = {
        id: `${Date.now()}-enter`,
        type: 'enter',
        zone_name: payload.data.zone_name,
        device_id: payload.data.device_id,
        recorded_at: payload.data.recorded_at,
      }
      setLogEntries((prev) => [entry, ...prev].slice(0, MAX_LOG_ENTRIES))
    }

    const onZoneExit = (payload: { data: ZoneExitPayload }) => {
      const entry: LogEntry = {
        id: `${Date.now()}-exit`,
        type: 'exit',
        zone_name: payload.data.zone_name,
        device_id: payload.data.device_id,
        recorded_at: payload.data.recorded_at,
      }
      setLogEntries((prev) => [entry, ...prev].slice(0, MAX_LOG_ENTRIES))
    }

    // Live position update from any device in the fleet
    const onAssetUpdate = (payload: { data: AssetUpdatePayload }) => {
      setAssetPositions((prev) => ({
        ...prev,
        [payload.data.device_id]: payload.data,
      }))
    }

    // Fleet snapshot sent on connection — hydrates current positions for all online devices
    const onFleetSnapshot = (payload: { data: { assets: Record<string, string>[] } }) => {
      const hydrated: Record<string, AssetUpdatePayload> = {}
      for (const asset of payload.data.assets) {
        if (!asset.device_id || !asset.lat || !asset.lng) continue
        hydrated[asset.device_id] = {
          device_id: asset.device_id,
          lat: parseFloat(asset.lat),
          lng: parseFloat(asset.lng),
          speed_kmh: asset.speed_kmh != null ? parseFloat(asset.speed_kmh) : null,
          heading: asset.heading != null ? parseFloat(asset.heading) : null,
          status: asset.status ?? null,
          last_ping_at: asset.last_ping_at ?? new Date().toISOString(),
        }
      }
      setAssetPositions(hydrated)
    }

    socket.on('connected', onConnected)
    socket.on('disconnect', onDisconnect)
    socket.on('connect_error', onConnectError)
    socket.on('zone:enter', onZoneEnter)
    socket.on('zone:exit', onZoneExit)
    socket.on('asset:update', onAssetUpdate)
    socket.on('fleet:snapshot', onFleetSnapshot)

    socket.connect()

    return () => {
      socket.off('connected', onConnected)
      socket.off('disconnect', onDisconnect)
      socket.off('connect_error', onConnectError)
      socket.off('zone:enter', onZoneEnter)
      socket.off('zone:exit', onZoneExit)
      socket.off('asset:update', onAssetUpdate)
      socket.off('fleet:snapshot', onFleetSnapshot)
      socket.disconnect()
    }
  }, [])

  return { connected, logEntries, error, assetPositions }
}
