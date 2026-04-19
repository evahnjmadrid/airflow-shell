export interface ZoneEnterPayload {
  zone_id: string
  zone_name: string
  asset_id: string
  device_id: string
  recorded_at: string
}

export interface ZoneExitPayload {
  zone_id: string
  zone_name: string
  asset_id: string
  device_id: string
  recorded_at: string
}

export interface AssetUpdatePayload {
  device_id: string
  lat: number
  lng: number
  speed_kmh: number | null
  heading: number | null
  status: string | null
  last_ping_at: string
}

export interface ConnectedPayload {
  tenantId: string
  socketId: string
}

export type LogEntry = {
  id: string
  type: 'enter' | 'exit'
  zone_name: string
  device_id: string
  recorded_at: string
}
