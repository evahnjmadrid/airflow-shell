export interface GeoJSONPolygon {
  type: 'Polygon'
  coordinates: number[][][]
}

export interface Zone {
  id: string
  name: string
  geometry: GeoJSONPolygon
  is_active: boolean
  created_at: string
}

export interface ZoneCreateBody {
  name: string
  geometry: GeoJSONPolygon
}

export interface ZoneEvent {
  id: string
  asset_id: string
  zone_id: string
  event_type: 'enter' | 'exit' | 'dwell'
  recorded_at: string
}
