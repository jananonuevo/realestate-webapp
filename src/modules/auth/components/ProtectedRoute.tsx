import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export const ProtectedRoute = () => {
  const { session, loading } = useAuth()

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Authenticating...</div>
  }

  return session ? <Outlet /> : <Navigate to="/login" replace />
}
