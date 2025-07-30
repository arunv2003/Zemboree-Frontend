// Next Imports
import { redirect } from 'next/navigation'

// Third-party Imports
import {  } from 'next-auth'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'
import { useSession } from 'next-auth/react'

const GuestOnlyRoute = async ({ children, lang }) => {
  const { data: session } = useSession()

  if (session) {
    console.log('User is authenticated, redirecting to home page via  GuestOnlyRoute');
    
    redirect(getLocalizedUrl(themeConfig.homePageUrl, lang))
  }

  return <>{children}</>
}

export default GuestOnlyRoute
