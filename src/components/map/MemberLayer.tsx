import { CircleMarker, Tooltip } from 'react-leaflet'
import type { AssetUpdatePayload } from '../../types/socket'

interface Props {
  assetPositions: Record<string, AssetUpdatePayload>
}

/** Renders a live pulsing dot for each online device on the admin map. */
export function MemberLayer({ assetPositions }: Props) {
  const assets = Object.values(assetPositions)
  if (assets.length === 0) return null

  return (
    <>
      {assets.map((asset) => (
        <CircleMarker
          key={asset.device_id}
          center={[asset.lat, asset.lng]}
          radius={10}
          pathOptions={{
            color: '#38bdf8',      // sky-400 border
            fillColor: '#0ea5e9',  // sky-500 fill
            fillOpacity: 0.85,
            weight: 2,
          }}
        >
          <Tooltip direction="top" offset={[0, -12]} permanent={false}>
            <div className="text-xs leading-tight">
              <div className="font-semibold text-sky-700">{asset.device_id}</div>
              {asset.speed_kmh != null && (
                <div className="text-slate-500">{Math.round(asset.speed_kmh)} km/h</div>
              )}
              {asset.status && (
                <div className="text-slate-500">{asset.status}</div>
              )}
              <div className="text-slate-400">
                {new Date(asset.last_ping_at).toLocaleTimeString()}
              </div>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </>
  )
}
