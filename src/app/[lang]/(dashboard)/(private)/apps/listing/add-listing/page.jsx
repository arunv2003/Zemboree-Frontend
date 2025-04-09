// MUI Imports
import Grid from '@mui/material/Grid2'

// Component Imports
import ListAddHeader from '@views/apps/listing/add-listing/ListAddHeader'

import AddListing from '@views/apps/listing/add-listing/AddListing'

// import ProductImage from '@views/apps/ecommerce/products/add/ProductImage'
// import ProductVariants from '@views/apps/ecommerce/products/add/ProductVariants'
// import ProductInventory from '@views/apps/ecommerce/products/add/ProductInventory'

const eCommerceProductsAdd = () => {
  return (
    <Grid container spacing={12}>
      <Grid size={{ xs: 12 }}>
        <ListAddHeader />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Grid container spacing={12}>
          <Grid size={{ xs: 12 }}>
            <AddListing />
          </Grid>
          {/* <Grid size={{ xs: 12 }}>
            <ProductImage />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ProductVariants />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ProductInventory />
          </Grid> */}
        </Grid>
      </Grid>
    </Grid>
  )
}

export default eCommerceProductsAdd
