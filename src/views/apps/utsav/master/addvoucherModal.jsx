'use client'


// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import { BoxIcon } from 'lucide-react'
import { Box, MenuItem, TextField } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import { useState } from 'react'

const AddvoucherModal = ({open,SubmitVoucher, handleClose,OnchangeVoucher, voucher,formErrors}) => {


  return (
    
    <>
     
      <Dialog
        onClose={handleClose}
        aria-labelledby='customized-dialog-title'
        open={open}
        fullWidth
        closeAfterTransition={false}
        PaperProps={{ sx: { overflow: 'visible' } }}
      >
        <DialogTitle id='customized-dialog-title'>
          <Typography variant='h5' component='span'>
            Voucher Type
          </Typography>
          <DialogCloseButton onClick={handleClose} disableRipple>
            <i className='tabler-x' />
          </DialogCloseButton>
        </DialogTitle>
        <DialogContent>
          <Typography>
         


           <div className='flex flex-col m-2'>
                        <div className='m-2'>

                          <TextField
                          
                            name='vouchertype'
                            label='Voucher Type'
                            value={voucher.vouchertype ||''}
                            onChange={OnchangeVoucher}
                            fullWidth
                            multiline
                            rows={1} // Increase this for more height
                            variant='outlined'
                            error={!!formErrors.vouchertype}
                            helperText={formErrors.vouchertype}
                        
                          />
                        </div>
                      </div>

             <div className='m-4'>
              <CustomTextField
                className='my-2'
                select
                fullWidth
                value={voucher.status ||''}
                name='status'
                label='Status'
                id='controlled-select'
                slotProps={{
                  select: {
                    onChange: OnchangeVoucher
                  }
                }}
              >
                <MenuItem value='Active'>Active</MenuItem>
                <MenuItem value='InActive'>InActive</MenuItem>
              </CustomTextField>
            </div>     


          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={SubmitVoucher} variant='contained'>
            Add Voucher
          </Button>
          <Button onClick={handleClose} variant='tonal' color='secondary'>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default AddvoucherModal
