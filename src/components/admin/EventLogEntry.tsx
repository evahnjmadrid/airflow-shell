import type { LogEntry } from '../../types/socket'

interface Props {
  entry: LogEntry
}

export function EventLogEntry({ entry }: Props) {
  const time = new Date(entry.recorded_at).toLocaleTimeString()
  const isEnter = entry.type === 'enter'

  return (
    <div className="flex items-start gap-3 px-4 py-2 border-b border-slate-700/50 hover:bg-slate-800/50">
      <span
        className={`mt-0.5 shrink-0 w-2 h-2 rounded-full ${isEnter ? 'bg-green-400' : 'bg-orange-400'}`}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-100 truncate">
          <span className={isEnter ? 'text-green-400' : 'text-orange-400'}>
            {isEnter ? 'ENTER' : 'EXIT'}
          </span>{' '}
          <span className="font-medium">{entry.zone_name}</span>
        </p>
        <p className="text-xs text-slate-500 truncate">{entry.device_id}</p>
      </div>
      <span className="text-xs text-slate-500 shrink-0">{time}</span>
    </div>
  )
}
