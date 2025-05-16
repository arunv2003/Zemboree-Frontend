import { Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { Pencil, Square, Trash2 } from 'lucide-react'
import React, { useState } from 'react'
import tableStyles from '@core/styles/table.module.css'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import billRoute from '@/services/utsav/billing'
import { toast } from 'react-toastify'
import PaginationRounded from './pagination'
import categoryRoute from '@/services/utsav/category'
import Avatar from '@mui/material/Avatar'


// const imageBaseUrl = 'http://localhost:8000/uploads';
const imageBaseUrl = 'http://localhost:8000/uploads1';



function Tab3({ categorydata, statusStyles, getcategorydata }) {


  const [formErrors, setFormErrors] = useState({})
  const validateFields = data => {
    let errors = {}

    if (!data.categoryname) errors.categoryname = 'Category name is required'
    if (!data.status) errors.status = 'Status is required'

    return errors
  }

  console.log(categorydata, "kjjjjj")

  // pagination 

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // or whatever number of rows per page you want

  const paginatedData = [...categorydata]
    .reverse()
    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);



  const [Categoryupdate, setcategoryupdate] = useState({});
  const [Categoryupdateimage, setCategoryupdateimage] = useState({});

  const [Categoryopen, setCategoryOpen] = useState(false)
  const handleCategoryOpen = () => setCategoryOpen(true)
  const handleCategoryClose = () => setCategoryOpen(false)


  const OnchangeCategory = (e) => {
    setcategoryupdate({ ...Categoryupdate, [e.target.name]: e.target.value });
  };

  const onchangeimage = (e) => {
    setCategoryupdateimage((prev) => ({ ...prev, [e.target.name]: e.target.files[0] }));
  };

  // click edit button and get id from edit button (edit form mein data show krne k liye)
  const updateCategory = async (id) => {
    try {
      const response = await categoryRoute.getdatabyid(id);
      console.log(response.data);
      setcategoryupdate({
        categoryname: response.data.categoryname,
        status: response.data.status,
        id: response.data._id
      });

    } catch (error) {
      console.log(error);
    }
    // console.log(id);

  }

  // 
  const updatereq = async id => {
    // console.log(id,"uodatew")
    const { categoryname, status } = Categoryupdate;

    const formData = new FormData();
    formData.append("categoryname", categoryname);
    formData.append("status", status);

    if (Categoryupdateimage.webthumbnail) {
      // console.log(image.webthumbnail);
      formData.append("webthumbnail", Categoryupdateimage.webthumbnail);
    }
    if (Categoryupdateimage.mobthumbnail) {
      formData.append("mobthumbnail", Categoryupdateimage.mobthumbnail);
    }


    const errors = validateFields(Categoryupdate)
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setFormErrors({})
    let response = await categoryRoute.putData(id, formData)
    console.log(response)
    getcategorydata();
    handleCategoryClose();
    toast.success('Category Updated')
  };



  // delete

  const deletecategory = async (id) => {
    console.log(id)
    try {
      const deletecategory = await categoryRoute.deleteData(id);
      // console.log(deletecategory);\
      getcategorydata();
      toast.success('Category Deleted');


    } catch (error) {
      console.log(error)
    }

  }


  return (

    <>

      {/* edit category modal */}
      <Dialog
        onClose={handleCategoryClose}
        aria-labelledby='customized-dialog-title'
        open={Categoryopen}
        closeAfterTransition={false}
        fullWidth
        PaperProps={{ sx: { overflow: 'visible' } }}
      >
        <DialogTitle id='customized-dialog-title'>
          <Typography variant='h5' component='span'>
            Edit Category
          </Typography>
          <DialogCloseButton onClick={handleCategoryClose} disableRipple>
            <i className='tabler-x' />
          </DialogCloseButton>
        </DialogTitle>
        <DialogContent>
          <Typography>
            <div className='flex flex-col m-2'>
              <div className='m-2'>
                <TextField
                  name='categoryname'
                  label='Category Name'
                  onChange={OnchangeCategory}
                  fullWidth
                  value={Categoryupdate.categoryname || ''}
                  multiline
                  rows={1} // Increase this for more height
                  variant='outlined'
                  error={!!formErrors.categoryname}
                  helperText={formErrors.categoryname}
                />
              </div>
            </div>

            {/* web thumbnail */}
            <div className='flex flex-col m-2'>
              <label htmlFor='webimage' className='mx-2'>
                Web Thumbnail Image
              </label>
              <div className='m-2'>
                <Button variant='outlined' component='label' fullWidth>
                  Upload File
                  <input type='file' name='webthumbnail' hidden onChange={onchangeimage} id='webimage' />
                </Button>
              </div>
            </div>

            {/*  */}
            <div className='flex flex-col m-2'>
              <label htmlFor='mobimage' className='mx-2'>
                Mobile Thumbnail Image
              </label>
              <div className='m-2'>
                <Button variant='outlined' component='label' fullWidth>
                  Upload File
                  <input type='file' name='mobthumbnail' hidden onChange={onchangeimage} id='mobimage' />
                </Button>
              </div>
            </div>

            <div className='m-4'>
              <CustomTextField
                className='my-2'
                select
                fullWidth
                name='status'
                label='Status'
                id='controlled-select'
                value={Categoryupdate.status || ''}
                error={!!formErrors.status}
                helperText={formErrors.status}
                slotProps={{
                  select: {
                    onChange: OnchangeCategory
                  }
                }}
              >
                <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
              </CustomTextField>
            </div>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={(() => updatereq(Categoryupdate.id))} variant='contained'>
            Update Category
          </Button>
          <Button onClick={handleCategoryClose} variant='tonal' color='secondary'>
            Close
          </Button>
        </DialogActions>
      </Dialog>



      {/* table */}

      <TableContainer className='p-4' >
        <Table className={tableStyles.table}>
          <TableHead>
            <TableRow>
              <TableCell className='p-2'>Category Name</TableCell>
              <TableCell className='p-2'>Web thumbnail</TableCell>
              <TableCell className='p-2'>Mobile thumbnail</TableCell>
              <TableCell className='p-2'>Status</TableCell>
              <TableCell className='p-2'>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>

            {paginatedData.map((item, index) =>


              <TableRow key={index} className='border-b'>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <div className='font-medium'>{item.categoryname}</div>
                </TableCell>



                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>

                  <Avatar src={`${process.env.NEXT_PUBLIC_URL}/uploads/${item.webthumbnail}`} alt='' />
                </TableCell>

                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <Avatar src={`${process.env.NEXT_PUBLIC_URL}/uploads/${item.mobthumbnail}`} alt='' />
                </TableCell>

                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <Chip label={item.status} color={statusStyles[item.status]} variant='tonal' />
                </TableCell>

                <TableCell className='px-4 py-2 flex items-center gap-3'>
                  <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' onClick={(() => { updateCategory(item._id), handleCategoryOpen() })} />
                  <Trash2 className='text-red-500 size-5 cursor-pointer hover:scale-110 transition' onClick={(() => deletecategory(item._id))} />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>


      <div className='flex justify-end m-4'>
        <PaginationRounded
          count={Math.ceil(categorydata.length / itemsPerPage)}
          page={currentPage}
          onChange={(event, value) => setCurrentPage(value)}
        />

      </div>

    </>
  )
}

export default Tab3
