// components/ProtectedRoute.tsx

import { useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useRouter } from 'next/navigation'

export const ProtectedRoute = ({ permission, children }) => {
  const { hasPermission } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!hasPermission(permission)) {
      router.replace('/401')

    }
  }, [permission])

  return hasPermission(permission) ? children : null
}
