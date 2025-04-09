// MUI Imports
import Grid from '@mui/material/Grid2'

// Component Imports
import StateListTable from '@views/apps/listing/masters/location/states/states'
import ProductCard from '@views/apps/listing/masters/location/ProductCard'

// Data Imports
import { getEcommerceData } from '@/app/server/actions'

/* const getEcommerceData = async () => {
  // Vars
  const res = await fetch(`${process.env.API_URL}/apps/ecommerce`)

  if (!res.ok) {
    throw new Error('Failed to fetch ecommerce data')
  }

  return res.json()
} */
const statesList = async () => {
  // Vars
  const data = await getEcommerceData()

  return (
    <Grid container spacing={6}>
      {/* <Grid size={{ xs: 12 }}>
        <ProductCard />
      </Grid> */}
      <Grid size={{ xs: 12 }}>
        <StateListTable productData={data?.products} />
      </Grid>
    </Grid>
  )
}

export default statesList
