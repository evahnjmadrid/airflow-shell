import { Polygon } from 'react-leaflet'
import type { Zone } from '../../types/zones'
import { ZoneLabel } from './ZoneLabel'
import type { LatLngExpression } from 'leaflet'

interface Props {
  zones: Zone[]
  onDelete: (id: string) => void
}

export function ZoneLayer({ zones, onDelete }: Props) {
  return (
    <>
      {zones.map((zone) => {
        // GeoJSON coordinates are [lng, lat] — Leaflet needs [lat, lng]
        const positions: LatLngExpression[] = zone.geometry.coordinates[0].map(
          ([lng, lat]) => [lat, lng] as LatLngExpression,
        )
        return (
          <Polygon
            key={zone.id}
            positions={positions}
            pathOptions={{ color: '#0ea5e9', fillColor: '#0ea5e9', fillOpacity: 0.15, weight: 2 }}
          >
            <ZoneLabel zone={zone} onDelete={onDelete} />
          </Polygon>
        )
      })}
    </>
  )
}
