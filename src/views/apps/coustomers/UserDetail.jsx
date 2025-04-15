'use client'

import Image from 'next/image'

import { Card, Typography, Chip, Divider } from '@mui/material'

const UserProfileGrid = () => {
  const user = {
    name: 'POPEYE',
    username: 'popey19853',
    email: 'permissions.com',
    status: 'Active',
    manualStatus: 'Marriage',
    phone: '9847684375',
    DOB: '10/02/2003',
    isPhoneVerified: false,
    isEmailVerified: true,
    gender: 'Male',
    address: 'Lucknow',
    interest: 'Study',
    accountSource: 'Adenstokh, Facebook Property',
    accountCreatedBy: 'B2C',
    occupation: 'Emp-2597',
    lastActive: '08/02/2023 3:17 AM',
    createdAt: '08/02/2023 3:17 AM',
    updatedAt: '08/02/2023 7:20 AM',
    createdby: 'user',
    profileImage: '/images/profile-placeholder.png',
    loginDetails: {
      mode: 'Social',
      deviceType: 'Android',
      deviceModel: 'RMX2103',
      loggedAt: '08/02/2023 3:17 AM',
      loginBy: '222.327.26:153'
    }
  }

  return (
    <Card className='p-6 shadow-none '>
      {/* Header Buttons */}
      <div className='flex justify-between items-center mb-6 '>
        <Typography variant='h6' className='ml-6'>User Detail : {user.name}</Typography>
        <div className='flex gap-3'>
          <button className='bg-blue-500 text-white text-sm px-4 py-1.5 cursor-pointer  rounded'>
            View Following (0)
          </button>
          <button className='bg-blue-500 text-white text-sm px-4 py-1.5  cursor-pointer rounded'>Saved Posts</button>
        </div>
      </div>

      {/* Profile Image on Top */}
      <div className='flex  items-center justify-between px-7 mb-6 gap-10'>
        {/* <span className='text-sm font-medium mb-2'>Profile Image</span> */}
        <div className='border rounded-lg p-2'>
          <Image
            src='/images/MyLogo/SmallLogoHappening.png'
            alt='Profile'
            width={110}
            height={110}
            className='rounded-md'
            priority
          />
        </div>
        <div className='flex-1 space-y-6'>
          <UserRow label='Username' value={user.username} />
          <UserRow label='Name' value={user.name} />
          <UserRow label='Status' value={<Chip label={user.status} color='success' size='small' />} />
        </div>
      </div>

      {/* User Details */}
      <div className='flex flex-col lg:flex-row gap-10 px-7'>
        <div className='flex-1 space-y-6'>
          <UserRow label='Email' value={user.email} />
          <UserRow
            label='Email Verified'
            value={
              user.isEmailVerified ? (
                <span className='text-white bg-success p-1 rounded font-medium'>Verified</span>
              ) : (
                <span className='text-white bg-error p-1 rounded font-medium'>Non Verified</span>
              )
            }
          />

          <UserRow label='Marital Status' value={user.manualStatus} />
          <UserRow label='Gender' value={user.gender} />
          <UserRow label='Tell Us What You Love' value={user.interest} />
          <UserRow label='Occupation' value={user.occupation} />
          <UserRow label='Phone' value={user.phone} />
          <UserRow
            label='Phone Number'
            value={
              user.isPhoneVerified ? (
                <span className='text-white bg-success p-1 rounded font-medium'>Verified</span>
              ) : (
                <span className='text-white bg-error p-1 rounded font-medium'>Non Verified</span>
              )
            }
          />
          <UserRow label='Account Created By' value={user.createdby} />
          <UserRow label='Address' value={user.address} />
          <UserRow label='DOB' value={user.DOB} />
          <UserRow label='Last Active' value={user.lastActive} />
          <UserRow label='Created At' value={user.createdAt} />
          <UserRow label='Updated At' value={user.updatedAt} />
        </div>
      </div>

      <Divider className='my-6 ' />

      {/* Login Info */}

      <Typography variant='h6' className='mb-4 px-7 '>
        User Last Login Detail
      </Typography>
      <div className='flex flex-wrap gap-5 px-7 py-6'>
        <Detail label='Login Mode' value={user.loginDetails.mode} />
        <Detail label='Device Type' value={user.loginDetails.deviceType} />
        <Detail label='Device Model' value={user.loginDetails.deviceModel} />
        <Detail label='Logged At' value={user.loginDetails.loggedAt} />
        <Detail label='Login By' value={user.loginDetails.loginBy} />
      </div>
    </Card>
  )
}

const UserRow = ({ label, value }) => (
  <div className='flex justify-between border-b py-1 text-sm'>
    <span className='text-gray-600 font-medium w-1/2'>{label}</span>
    <span className='w-1/2 text-right'>{value || '-'}</span>
  </div>
)

const Detail = ({ label, value }) => (
  <div className='flex flex-col text-sm w-44'>
    <span className='text-gray-500'>{label}</span>
    <span className='font-medium'>{value}</span>
  </div>
)

export default UserProfileGrid
