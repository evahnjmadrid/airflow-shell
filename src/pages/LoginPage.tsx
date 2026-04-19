import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../lib/axios'
import { useAuthStore } from '../store/authStore'
import type { AuthUser } from '../types/auth'
import type { ApiSuccess } from '../types/api'
import { getDeviceId } from '../utils/deviceId'

interface LoginResponse {
  token: string
  user: AuthUser
}

export default function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await apiClient.post<ApiSuccess<LoginResponse>>(
        '/api/v1/users/login',
        { email, password, device_id: getDeviceId() },
      )
      const { token, user } = res.data.data
      login(token, user)

      if (user.role === 'driver') {
        navigate('/member', { replace: true })
      } else {
        navigate('/admin', { replace: true })
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Login failed — check your credentials'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white">AirFlow Shell</h1>
          <p className="text-slate-400 text-sm mt-1">API Handshake Test App</p>
        </div>

        <form
          onSubmit={(e) => { void handleSubmit(e) }}
          className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sky-500 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2 rounded-lg transition-colors text-sm"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-xs text-slate-600 text-center mt-4">
          Connecting to AirFlow API via tunnel
        </p>
      </div>
    </div>
  )
}
