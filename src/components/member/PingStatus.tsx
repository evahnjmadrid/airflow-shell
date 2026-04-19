interface Props {
  active: boolean
  lastPingAt: string | null
  error: string | null
}

export function PingStatus({ active, lastPingAt, error }: Props) {
  const lastTime = lastPingAt
    ? new Date(lastPingAt).toLocaleTimeString()
    : null

  return (
    <div className="rounded-xl bg-slate-800 border border-slate-700 p-5">
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`w-3 h-3 rounded-full shrink-0 ${active ? 'bg-green-400 animate-pulse' : 'bg-slate-600'}`}
        />
        <span className={`font-semibold ${active ? 'text-green-400' : 'text-slate-500'}`}>
          {active ? 'Tracking active' : 'Tracking paused'}
        </span>
      </div>

      {lastTime && (
        <p className="text-sm text-slate-400">
          Last ping: <span className="text-slate-200">{lastTime}</span>
        </p>
      )}

      {error && (
        <p className="mt-2 text-sm text-red-400">{error}</p>
      )}

      {active && (
        <p className="mt-3 text-xs text-slate-500">
          Keep this screen open and your screen awake for continuous tracking.
        </p>
      )}
    </div>
  )
}
