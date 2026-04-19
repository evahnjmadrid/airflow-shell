import { useState, type FormEvent } from 'react'
import type { AppUser, CreateUserBody, UserRole } from '../../types/users'
import type { AssetUpdatePayload } from '../../types/socket'

interface Props {
  users: AppUser[]
  assetPositions: Record<string, AssetUpdatePayload>
  onCreateUser: (body: CreateUserBody) => Promise<AppUser | null>
  onDeleteUser: (id: string) => Promise<void>
}

const ROLE_COLORS: Record<UserRole, string> = {
  admin: 'text-purple-400 bg-purple-400/10',
  manager: 'text-sky-400 bg-sky-400/10',
  driver: 'text-emerald-400 bg-emerald-400/10',
}

const BLANK: CreateUserBody = { email: '', password: '', role: 'driver', device_id: '' }

export function UserPanel({ users, assetPositions, onCreateUser, onDeleteUser }: Props) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<CreateUserBody>(BLANK)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const onlineDeviceIds = new Set(Object.keys(assetPositions))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError(null)
    setSubmitting(true)
    try {
      const body: CreateUserBody = {
        email: form.email,
        password: form.password,
        role: form.role,
        ...(form.device_id?.trim() ? { device_id: form.device_id.trim() } : {}),
      }
      await onCreateUser(body)
      setForm(BLANK)
      setShowForm(false)
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Failed to create user')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      await onDeleteUser(id)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700 shrink-0">
        <h2 className="text-sm font-semibold text-slate-200">
          Members{' '}
          <span className="text-slate-500 font-normal">({users.length})</span>
        </h2>
        <button
          onClick={() => { setShowForm((v) => !v); setFormError(null) }}
          className="text-xs text-sky-400 hover:text-sky-300 transition-colors font-medium"
        >
          {showForm ? 'Cancel' : '+ New'}
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <form
          onSubmit={(e) => { void handleSubmit(e) }}
          className="px-4 py-3 border-b border-slate-700 bg-slate-800/60 space-y-2 shrink-0"
        >
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
          <input
            type="password"
            placeholder="Password (min 10 chars)"
            required
            minLength={10}
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
          <div className="flex gap-2">
            <select
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as UserRole }))}
              className="flex-1 bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-sky-500"
            >
              <option value="driver">Driver</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
            <input
              type="text"
              placeholder="Device ID (optional)"
              value={form.device_id ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, device_id: e.target.value }))}
              className="flex-1 bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>
          {formError && (
            <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded px-2 py-1">
              {formError}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white text-xs font-medium py-1.5 rounded transition-colors"
          >
            {submitting ? 'Creating…' : 'Create User'}
          </button>
        </form>
      )}

      {/* User list */}
      <div className="flex-1 overflow-y-auto">
        {users.length === 0 ? (
          <p className="px-4 py-6 text-xs text-slate-500 text-center">
            No users yet.
            <br />
            Click + New to create one.
          </p>
        ) : (
          users.map((user) => {
            const isOnline =
              user.device_id != null && onlineDeviceIds.has(user.device_id)
            const pos = user.device_id ? assetPositions[user.device_id] : undefined

            return (
              <div
                key={user.id}
                className="flex items-start gap-2 px-4 py-2.5 border-b border-slate-700/50 hover:bg-slate-800/40"
              >
                {/* Online indicator */}
                <span
                  className={`mt-1 w-2 h-2 rounded-full shrink-0 ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}
                  title={isOnline ? 'Online' : 'Offline'}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-200 truncate">{user.email}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ${ROLE_COLORS[user.role]}`}
                    >
                      {user.role}
                    </span>
                  </div>

                  {user.device_id && (
                    <div className="text-[10px] text-slate-500 truncate mt-0.5 font-mono">
                      {user.device_id}
                    </div>
                  )}

                  {isOnline && pos && (
                    <div className="text-[10px] text-emerald-400/80 mt-0.5">
                      {pos.speed_kmh != null ? `${Math.round(pos.speed_kmh)} km/h · ` : ''}
                      {pos.lat.toFixed(5)}, {pos.lng.toFixed(5)}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => { void handleDelete(user.id) }}
                  disabled={deletingId === user.id}
                  className="text-xs text-red-400/60 hover:text-red-400 disabled:opacity-30 transition-colors shrink-0 px-1 mt-0.5"
                  title="Delete user"
                >
                  {deletingId === user.id ? '…' : '✕'}
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
