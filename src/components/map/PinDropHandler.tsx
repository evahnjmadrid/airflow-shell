import { useMapEvents } from 'react-leaflet'
import { circlePolygon } from '../../utils/circlePolygon'
import type { ZoneCreateBody } from '../../types/zones'

interface Props {
  radiusMeters: number
  onCreateZone: (body: ZoneCreateBody) => void
}

let zoneCounter = 1

export function PinDropHandler({ radiusMeters, onCreateZone }: Props) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng
      const geometry = circlePolygon(lat, lng, radiusMeters)
      const name = `Zone ${zoneCounter++}`
      onCreateZone({ name, geometry })
    },
  })
  return null
}
