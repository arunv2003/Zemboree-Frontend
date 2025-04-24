'use client'
// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'
import EditUserInfo from '@components/dialogs/edit-user-info'
import OpenDialogOnElementClick from '@components/dialogs/OpenDialogOnElementClick'

const CustomerDetails = ({ customerData, selectedUser }) => {
  // console.log('selectedUserselectedUserselectedUser', selectedUser)
  // Vars
  const buttonProps = {
    // variant: 'contained',
    // children: 'Edit Details '
  }

  return (
    <Card>
      <CardContent className='flex flex-col pbs-8 gap-6 '>
        {/* <div className='flex flex-col justify-self-center items-center gap-6'>
          <div className='flex flex-col items-center gap-4'>
            <CustomAvatar src={customerData?.avatar} variant='rounded' alt='Customer Avatar' size={120} />
            <div className='flex flex-col items-center text-center'>
              <Typography variant='h5'>{customerData?.customer}</Typography>
              <Typography>Customer ID #{customerData?.customerId}</Typography>
            </div>
          </div>
          <div className='flex items-center justify-around gap-4 flex-wrap is-full'>
            <div className='flex items-center gap-4'>
              <CustomAvatar variant='rounded' skin='light' color='primary'>
                <i className='tabler-shopping-cart' />
              </CustomAvatar>
              <div>
                <Typography variant='h5'>{customerData?.order}</Typography>
                <Typography>Orders</Typography>
              </div>
            </div>
            <div className='flex items-center gap-4'>
              <CustomAvatar variant='rounded' skin='light' color='primary'>
                <i className='tabler-currency-dollar' />
              </CustomAvatar>
              <div>
                <Typography variant='h5'>${customerData?.totalSpent}</Typography>
                <Typography>Spent</Typography>
              </div>
            </div>
          </div>
        </div> */}
        <div className='flex flex-col gap-4'>
          <Typography variant='h5'>All Details</Typography>
          <Divider />
          <div className='flex flex-col gap-2'>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                Created At:
              </Typography>
              <Typography>{selectedUser?.createdAt &&
                  new Date(selectedUser.createdAt).toLocaleDateString()}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                Updated At:
              </Typography>
              <Typography>{selectedUser?.updatedAt &&
                  new Date(selectedUser.updatedAt).toLocaleDateString()}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                Country:
              </Typography>
              <Typography>{selectedUser?.country?.name}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                State :
              </Typography>
              <Typography>{selectedUser?.state?.name}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                City :
              </Typography>
              <Typography>{selectedUser?.city?.name}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                Area :
              </Typography>
              <Typography>{selectedUser?.area?.name}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                Gender :
              </Typography>
              <Typography>{selectedUser?.gender?.name}</Typography>
            </div>
            <div className="flex justify-between items-center px-10">
              <Typography color="text.primary" className="font-medium">
                Date of Birth:
              </Typography>
              <Typography>
                {selectedUser?.dathOfBirth &&
                  new Date(selectedUser.dathOfBirth).toLocaleDateString()}
              </Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                User Type :
              </Typography>
              <Typography>{selectedUser?.type &&
                selectedUser?.type.charAt(0).toUpperCase() +
                selectedUser?.type.slice(1).toLowerCase()}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                maritalStatus:
              </Typography>
              <Typography >{selectedUser?.maritalStatus?.name &&
                selectedUser?.maritalStatus?.name.charAt(0).toUpperCase() +
                selectedUser?.maritalStatus?.name.slice(1).toLowerCase()}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                Occupation:
              </Typography>
              <Typography >{selectedUser?.occupation?.name &&
                selectedUser?.occupation?.name.charAt(0).toUpperCase() +
                selectedUser?.occupation?.name.slice(1).toLowerCase()}</Typography>
            </div>
            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
                Interest:
              </Typography>
              <Typography className="flex flex-wrap items-center gap-2 ">
                {selectedUser?.interest?.map((item, index) => (
                  <span key={index} className="bg-gray-100 text-sm px-2 py-1  rounded">
                    {item.name}
                  </span>
                ))}
              </Typography>
            </div>

            <div className='flex justify-between items-center px-10'>
              <Typography color='text.primary' className='font-medium'>
              Referral code :
              </Typography>
              <Typography>{selectedUser?.referralCode}</Typography>
            </div>
          </div>
        </div>
        <OpenDialogOnElementClick element={Button} elementProps={buttonProps} dialog={EditUserInfo} />
      </CardContent>
    </Card>
  )
}

export default CustomerDetails
