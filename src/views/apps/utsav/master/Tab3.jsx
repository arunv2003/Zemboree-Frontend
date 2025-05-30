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
import Image from '@/services/imageService'
import { useAuth } from '@/contexts/AuthContext'

function Tab3({ categorydata, statusStyles, getcategorydata }) {
  const [currentWebThumbnail, setCurrentWebThumbnail] = useState('');
  const [currentMobThumbnail, setCurrentMobThumbnail] = useState('');
  const [selectedWebFile, setSelectedWebFile] = useState(null);
  const [selectedMobFile, setSelectedMobFile] = useState(null);

  const { hasPermission } = useAuth();
  const [formErrors, setFormErrors] = useState({})
  const validateFields = data => {
    let errors = {}
    if (!data.categoryname) errors.categoryname = 'Category name is required'
    if (!data.status) errors.status = 'Status is required'
    return errors
  }

  // pagination 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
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

  const onchangeimage = async (e) => {
    const { name, files } = e.target;
    const image = {
      image: e.target.files[0]
    }
    const result = await Image.uploadImage(image)
    console.log(result)
    if (result.data.url) {
      setCategoryupdateimage(prev => ({
        ...prev,
        [name]: result.data.url,
      }));
      // Clear error when file is selected
      if (formErrors[name]) {
        setFormErrors(prev => ({ ...prev, [name]: '' }))
      }
    }
  };


  const updateCategory = async (id) => {
    try {
      const response = await categoryRoute.getdatabyid(id);
      setcategoryupdate({
        categoryname: response.data.categoryname,
        status: response.data.status,
        id: response.data._id
      });
      setCurrentWebThumbnail(response.data.webthumbnail);
      setCurrentMobThumbnail(response.data.mobthumbnail);
      setSelectedWebFile(null);
      setSelectedMobFile(null);
    } catch (error) {
      console.log(error);
    }
  }

  const updatereq = async id => {
    const { categoryname, status } = Categoryupdate;
    const formData = new FormData();
    formData.append("categoryname", categoryname);
    formData.append("status", status);

    if (Categoryupdateimage.webthumbnail) {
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

  const deletecategory = async (id) => {
    try {
      const deletecategory = await categoryRoute.deleteData(id);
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
                  rows={1}
                  variant='outlined'
                  error={!!formErrors.categoryname}
                  helperText={formErrors.categoryname}
                />
              </div>
            </div>

            {/* Web Thumbnail Section */}
            <div className='flex flex-col m-2'>
              <label htmlFor='webimage' className='mx-2'>
                Web Thumbnail Image
              </label>
              <div className='m-2'>
                <Button variant='outlined' component='label' fullWidth>
                  Upload File
                  <input type='file' name='webthumbnail' hidden onChange={onchangeimage} id='webimage' accept='image/*' />
                </Button>
                {selectedWebFile ? (
                  <Typography variant='body2' className='mt-1 text-green-600 truncate inline-block w-96 align-bottom'>
                    Selected file: {selectedWebFile.name}
                  </Typography>
                ) : currentWebThumbnail ? (
                  <Typography variant='body2' className='mt-1 text-green-600 truncate inline-block w-96 align-bottom'>
                    Current file: {currentWebThumbnail}
                  </Typography>
                ) : (
                  <Typography variant='body2' className='mt-1'>
                    No file selected
                  </Typography>
                )}
              </div>
            </div>

            {/* Mobile Thumbnail Section */}
            <div className='flex flex-col m-2'>
              <label htmlFor='mobimage' className='mx-2'>
                Mobile Thumbnail Image
              </label>
              <div className='m-2'>
                <Button variant='outlined' component='label' fullWidth>
                  Upload File
                  <input type='file' name='mobthumbnail' hidden onChange={onchangeimage} id='mobimage' accept='image/*' />
                </Button>
                {selectedMobFile ? (
                  <Typography variant='body2' className='mt-1 text-green-600 truncate inline-block w-96 align-bottom' >
                    Selected file: {selectedMobFile.name}
                  </Typography>
                ) : currentMobThumbnail ? (
                  <Typography variant='body2' className='mt-1 text-green-600 truncate inline-block w-96 align-bottom'>
                    Current file: {currentMobThumbnail}
                  </Typography>
                ) : (
                  <Typography variant='body2' className='mt-1'>
                    No file selected
                  </Typography>
                )}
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
                <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
              </CustomTextField>
            </div>
          </Typography>
        </DialogContent>
        <DialogActions>
          {hasPermission('utsav_master:edit') &&
            Categoryupdateimage.webthumbnail ? <Button onClick={(() => updatereq(Categoryupdate.id))} variant='contained'>
            Update Category
          </Button> : <Button onClick={''} variant='contained' disabled>
            Update Category
          </Button>
          }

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
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                  {item.webthumbnail ? (
                    <Avatar
                      src={item.webthumbnail}
                      alt='Web thumbnail'
                      onError={(e) => {
                        e.target.src = '/images/default-thumbnail.png'; // Fallback image
                      }}
                    />
                  ) : (
                    <Avatar src='/images/default-thumbnail.png' alt='No thumbnail' />
                  )}
                </TableCell>

                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                  {item.mobthumbnail ? (
                    <Avatar
                      src={item.mobthumbnail}
                      alt='Mobile thumbnail'
                      onError={(e) => {
                        e.target.src = '/images/default-thumbnail.png'; // Fallback image
                      }}
                    />
                  ) : (
                    <Avatar src='/images/default-thumbnail.png' alt='No thumbnail' />
                  )}
                </TableCell>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <Chip label={item.status} color={statusStyles[item.status]} variant='tonal' />
                </TableCell>
                <TableCell className='px-4 py-2 flex items-center gap-3'>
                  {hasPermission('utsav_master:edit') &&
                    <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' onClick={(() => { updateCategory(item._id), handleCategoryOpen() })} />
                  }

                  {hasPermission('utsav_master:delete') &&
                    <Trash2 className='text-red-500 size-5 cursor-pointer hover:scale-110 transition' onClick={(() => deletecategory(item._id))} />
                  }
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
