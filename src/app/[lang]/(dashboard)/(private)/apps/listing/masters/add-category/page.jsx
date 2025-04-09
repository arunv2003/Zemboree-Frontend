// MUI Imports
import Grid from '@mui/material/Grid2'

// Component Imports
import AddCategoryHeader from '@views/apps/listing/masters/business-category/add-category/addCategoryHeader'
import AddCategory from '@views/apps/listing/masters/business-category/add-category/addCategory'
import CategoryImage from '@views/apps/listing/masters/business-category/add-category/categoryImage'

const listingAddCategory = () => {
  return (
    <Grid container spacing={12}>
      <Grid size={{ xs: 12 }}>
        <AddCategoryHeader />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <Grid container spacing={12}>
          <Grid size={{ xs: 12 }}>
            <AddCategory />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <CategoryImage />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <CategoryImage />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <CategoryImage />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <CategoryImage />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default listingAddCategory
