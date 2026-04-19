import type { Zone } from '../../types/zones'

interface Props {
  zones: Zone[]
  onDelete: (id: string) => void
}

export function ZoneSidebar({ zones, onDelete }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-2 bg-slate-800 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-200">
          Zones{' '}
          <span className="text-slate-500 font-normal">({zones.length})</span>
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {zones.length === 0 ? (
          <p className="px-4 py-6 text-xs text-slate-500 text-center">
            No zones yet.
            <br />
            Click anywhere on the map to drop a pin.
          </p>
        ) : (
          zones.map((zone) => (
            <div
              key={zone.id}
              className="flex items-center gap-2 px-4 py-2 border-b border-slate-700/50 hover:bg-slate-800/50"
            >
              <span className="flex-1 text-sm text-slate-200 truncate">
                {zone.name}
              </span>
              <button
                onClick={() => onDelete(zone.id)}
                className="text-xs text-red-400 hover:text-red-300 shrink-0 px-1"
                title="Delete zone"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
