import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { useZones } from '../hooks/useZones'
import { useSocket } from '../hooks/useSocket'
import { useUsers } from '../hooks/useUsers'
import { AirflowMap } from '../components/map/AirflowMap'
import { ZoneLayer } from '../components/map/ZoneLayer'
import { MemberLayer } from '../components/map/MemberLayer'
import { PinDropHandler } from '../components/map/PinDropHandler'
import { EventLog } from '../components/admin/EventLog'
import { ZoneSidebar } from '../components/admin/ZoneSidebar'
import { RadiusSlider } from '../components/admin/RadiusSlider'
import { UserPanel } from '../components/admin/UserPanel'
import type { ZoneCreateBody } from '../types/zones'

type Tab = 'zones' | 'members' | 'events'

export default function AdminDashboard() {
  const { user, logout } = useAuthStore()
  const { zones, createZone, deleteZone } = useZones()
  const { connected, logEntries, error: socketError, assetPositions } = useSocket()
  const { users, createUser, deleteUser } = useUsers()
  const [radius, setRadius] = useState(100)
  const [activeTab, setActiveTab] = useState<Tab>('members')

  const handleCreateZone = (body: ZoneCreateBody) => {
    void createZone(body)
  }

  const handleDeleteZone = (id: string) => {
    void deleteZone(id)
  }

  const onlineCount = Object.keys(assetPositions).length

  const TAB_LABELS: Record<Tab, string> = {
    zones: `Zones (${zones.length})`,
    members: `Members (${users.length})`,
    events: `Events`,
  }

  return (
    <div className="h-screen bg-slate-900 flex flex-col overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-sky-400 font-bold text-sm">AirFlow</span>
          <span className="text-slate-500 text-xs">Admin</span>
        </div>
        <div className="flex items-center gap-3">
          {onlineCount > 0 && (
            <span className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {onlineCount} online
            </span>
          )}
          <span className="text-xs text-slate-400">{user?.email}</span>
          <button
            onClick={logout}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Main layout: map | right panel */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map area */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <RadiusSlider value={radius} onChange={setRadius} />
          <div className="flex-1 relative">
            <div className="absolute inset-0">
              <AirflowMap>
                <ZoneLayer zones={zones} onDelete={handleDeleteZone} />
                <MemberLayer assetPositions={assetPositions} />
                <PinDropHandler radiusMeters={radius} onCreateZone={handleCreateZone} />
              </AirflowMap>
            </div>
          </div>
          <div className="px-3 py-1.5 bg-slate-800/80 border-t border-slate-700 text-xs text-slate-500">
            Click anywhere on the map to drop a geofence pin • radius: {radius}m
          </div>
        </div>

        {/* Right panel with tabs */}
        <div className="w-72 flex flex-col border-l border-slate-700 shrink-0 overflow-hidden">
          {/* Tab bar */}
          <div className="flex shrink-0 border-b border-slate-700 bg-slate-800">
            {(['zones', 'members', 'events'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 text-xs font-medium transition-colors relative ${
                  activeTab === tab
                    ? 'text-sky-400'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {TAB_LABELS[tab]}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-400" />
                )}
                {tab === 'events' && connected && (
                  <span className="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-green-400 align-middle" />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-hidden">
            {activeTab === 'zones' && (
              <ZoneSidebar zones={zones} onDelete={handleDeleteZone} />
            )}
            {activeTab === 'members' && (
              <UserPanel
                users={users}
                assetPositions={assetPositions}
                onCreateUser={createUser}
                onDeleteUser={deleteUser}
              />
            )}
            {activeTab === 'events' && (
              <EventLog
                entries={logEntries}
                connected={connected}
                error={socketError}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
