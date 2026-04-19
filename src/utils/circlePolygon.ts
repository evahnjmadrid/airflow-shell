import circle from '@turf/circle'
import type { GeoJSONPolygon } from '../types/zones'

/**
 * Generates a GeoJSON Polygon approximating a circle.
 * Turf uses [longitude, latitude] — Leaflet gives {lat, lng} — we handle the swap here.
 */
export function circlePolygon(
  lat: number,
  lng: number,
  radiusMeters: number,
): GeoJSONPolygon {
  const feature = circle([lng, lat], radiusMeters / 1000, {
    steps: 64,
    units: 'kilometers',
  })
  return feature.geometry as GeoJSONPolygon
}
