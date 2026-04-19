import { Popup } from 'react-leaflet'
import type { Zone } from '../../types/zones'

interface Props {
  zone: Zone
  onDelete: (id: string) => void
}

export function ZoneLabel({ zone, onDelete }: Props) {
  return (
    <Popup>
      <div className="text-sm min-w-[140px]">
        <p className="font-semibold mb-2">{zone.name}</p>
        <button
          onClick={() => onDelete(zone.id)}
          className="text-xs text-red-500 hover:text-red-700 underline"
        >
          Delete zone
        </button>
      </div>
    </Popup>
  )
}
