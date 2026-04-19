interface Props {
  onRequest: () => void
}

export function LocationPermissionPrompt({ onRequest }: Props) {
  return (
    <div className="rounded-xl bg-slate-800 border border-yellow-600/50 p-5 text-center">
      <p className="text-2xl mb-3">📍</p>
      <h3 className="font-semibold text-slate-100 mb-2">Location access needed</h3>
      <p className="text-sm text-slate-400 mb-4">
        AirFlow needs your location to send check-in pings to the API. Your
        position is only sent to your organisation's AirFlow API.
      </p>
      <button
        onClick={onRequest}
        className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
      >
        Allow location
      </button>
    </div>
  )
}
