import { MapContainer, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import type { ReactNode } from 'react'

// Vite breaks Leaflet's default icon PNG resolution — re-bind manually
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
})

interface Props {
  children?: ReactNode
}

export function AirflowMap({ children }: Props) {
  return (
    <MapContainer
      center={[39.8283, -98.5795]} // geographic center of the US — recenters on first location fix
      zoom={4}
      className="w-full h-full"
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {children}
    </MapContainer>
  )
}
