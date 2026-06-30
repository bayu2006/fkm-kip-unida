import { Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { UserRole } from '@/types'
import { Loader2 } from 'lucide-react'

interface Props {
  children: React.ReactNode
  requiredRole?: UserRole
  onUnauth?: () => void
}

export default function ProtectedRoute({ children, requiredRole }: Props) {
  const { user, profile, loading } = useAuth()

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="animate-spin text-navy" size={32} />
    </div>
  )

  if (!user) return <Navigate to="/" replace />

  if (requiredRole && profile?.role !== requiredRole && profile?.role !== 'admin')
    return <Navigate to="/dashboard" replace />

  return <>{children}</>
}
