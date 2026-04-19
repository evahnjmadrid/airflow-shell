import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { usePingLoop } from '../hooks/usePingLoop'
import { PingStatus } from '../components/member/PingStatus'
import { LocationPermissionPrompt } from '../components/member/LocationPermissionPrompt'
import { getDeviceId } from '../utils/deviceId'

export default function MemberView() {
  const { user, logout } = useAuthStore()
  const pingState = usePingLoop()
  const [permissionRequested, setPermissionRequested] = useState(false)

  const requestPermission = () => {
    setPermissionRequested(true)
    // Triggering a watchPosition will prompt the browser — usePingLoop
    // already does this on mount for users with device_id. This button
    // is shown only as a fallback UI hint; the hook handles the actual request.
  }

  const showPrompt =
    !permissionRequested &&
    !pingState.active &&
    !pingState.permissionDenied &&
    !pingState.error

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-sky-400 font-bold text-sm">AirFlow</span>
          <span className="text-slate-500 text-xs">Member</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">{user?.email}</span>
          <button
            onClick={logout}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-4 py-6 max-w-md mx-auto w-full space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Location Tracking</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Device ID:{' '}
            <span className="text-slate-300 font-mono text-xs">{user?.device_id ?? getDeviceId()}</span>
          </p>
        </div>

        {showPrompt ? (
          <LocationPermissionPrompt onRequest={requestPermission} />
        ) : pingState.permissionDenied ? (
          <div className="rounded-xl bg-slate-800 border border-red-500/40 p-5 text-center">
            <p className="text-red-400 font-semibold mb-1">Location access denied</p>
            <p className="text-sm text-slate-400">
              Enable location permissions in your browser settings and reload.
            </p>
          </div>
        ) : (
          <PingStatus
            active={pingState.active}
            lastPingAt={pingState.lastPingAt}
            error={pingState.error}
          />
        )}

        {/* Info card */}
        <div className="rounded-xl bg-slate-800/50 border border-slate-700 p-4">
          <h3 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
            How it works
          </h3>
          <ul className="space-y-1 text-xs text-slate-400">
            <li>📍 Your location is sent to the AirFlow API every 5 seconds</li>
            <li>🗺 When you enter an admin-defined zone, the admin sees a live alert</li>
            <li>🔑 Pings use your injected API key — no manual setup required</li>
            <li>📱 Keep this screen open for continuous tracking</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
