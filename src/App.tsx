import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import { AuthGuard } from './components/auth/AuthGuard'
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import MemberView from './pages/MemberView'

function RootRedirect() {
  const { isAuthenticated, user } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <Navigate to={user?.role === 'driver' ? '/member' : '/admin'} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <AuthGuard allowedRoles={['admin', 'manager']}>
              <AdminDashboard />
            </AuthGuard>
          }
        />
        <Route
          path="/member"
          element={
            <AuthGuard allowedRoles={['driver']}>
              <MemberView />
            </AuthGuard>
          }
        />
        <Route path="/" element={<RootRedirect />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
