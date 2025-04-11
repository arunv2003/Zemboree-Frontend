// Component Imports
import Roles from '@views/apps/roles'

// Data Imports
import { getUserData } from '@/app/server/actions'
import BusinessLegalTable from '@/views/apps/listing/masters/business-legal/BusinessLegalTable'

/* const getUserData = async () => {
  const res = await fetch(`${process.env.API_URL}/apps/user-list`)
  if (!res.ok) {
    throw new Error('Failed to fetch userData')
  }
  return res.json()
} */
const BusinessLegalApp = async () => {
  // Vars
  const data = await getUserData()

  return <BusinessLegalTable userData={data} />
}

export default BusinessLegalApp
