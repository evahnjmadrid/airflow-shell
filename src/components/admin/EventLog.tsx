import { EventLogEntry } from './EventLogEntry'
import type { LogEntry } from '../../types/socket'

interface Props {
  entries: LogEntry[]
  connected: boolean
  error: string | null
}

export function EventLog({ entries, connected, error }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-200">Live Events</h2>
        <span
          className={`flex items-center gap-1.5 text-xs ${connected ? 'text-green-400' : error ? 'text-red-400' : 'text-slate-500'}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-green-400 animate-pulse' : error ? 'bg-red-400' : 'bg-slate-500'}`}
          />
          {connected ? 'Live' : error ? 'Error' : 'Connecting…'}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {entries.length === 0 ? (
          <p className="px-4 py-6 text-xs text-slate-500 text-center">
            Waiting for zone events…
            <br />
            Drop a pin on the map, then have the member enter the zone.
          </p>
        ) : (
          entries.map((e) => <EventLogEntry key={e.id} entry={e} />)
        )}
      </div>
    </div>
  )
}
