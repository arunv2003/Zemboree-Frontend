// Third-party Imports
import { getServerSession } from 'next-auth'

// Component Imports
import AuthRedirect from '@/components/AuthRedirect'
import { useSession } from 'next-auth/react'

export default async function AuthGuard({ children, locale }) {
  const { data: session } = useSession()
  console.log('AuthGuard: session', session);
  

  return <>{session ? children : <AuthRedirect lang={locale} />}</>
}
