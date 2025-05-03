'use client'
import CouponRoute from '@/services/utsav/managecoupon/manage'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Tab from '@mui/material/Tab'
import Typography from '@mui/material/Typography'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'

// Component Imports
import CustomTabList from '@core/components/mui/TabList'

function Showcoupon() {
  const [value, setValue] = useState('1')

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  const [showcoupon, setshowcoupon] = useState([])
  const { id } = useParams()

  useEffect(() => {
    const editid = async () => {
      const result = await CouponRoute.getdatabyid(id)
      const data = result.data

      setshowcoupon({
        ...data
      })
    }

    editid()
  }, [])

  console.log(showcoupon)

  // formate date
  const expiryDateFun = ExpiryDate => {
    const date = new Date(ExpiryDate)
    const formattedDate = date.toLocaleDateString('en-GB') // This formats it as dd/mm/yyyy
    return formattedDate
    // console.log(formattedDate)
  }

  return (
    <div className='p-6 shadow overflow'>
      <div>
        {/* heading */}
        <div className='text-center '>
          <h3>Coupon Details</h3>
        </div>

        <div className='p-2'>
          <TabContext value={value}>
            <div className='flex h-full'>
              {/* Tabs */}
              <div className='flex flex-col border-r border-gray-300 pr-4 min-w-[180px]'>
                <CustomTabList
                  pill='true'
                  orientation='vertical'
                  onChange={handleChange}
                  aria-label='customized vertical tabs example'
                >
                  <Tab value='1' label='Overview' className='items-start text-left' />
                  <Tab value='2' label='Location' className='items-start text-left' />
                  <Tab value='3' label='Validity' className='items-start text-left' />
                  <Tab value='4' label='Discounts' className='items-start text-left' />
                  <Tab value='5' label='Redeem' className='items-start text-left' />
                  <Tab value='6' label='Vendor Detail' className='items-start text-left' />
                </CustomTabList>
              </div>

              {/* Tab Panels */}
              <div className='pl-6 w-full'>
                <TabPanel value='1'>
                  <Typography className='flex mx-6 mt-0 flex-col'>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Coupon ID:</span>
                      {showcoupon.couponId}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Create Date:</span> {showcoupon.createdAt}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Title:</span> {showcoupon.title}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Utsav Category:</span> {showcoupon.category}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Voucher Type:</span> {showcoupon.vouchertype}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Description:</span> {showcoupon.description}
                    </p>
                    <p className='m-2'>
  <span className='font-bold mx-2'>Days Valid:</span>
  {(() => {
    const created = new Date(showcoupon.createdAt)
    const expiry = new Date(showcoupon.expiryDate)
    const diffTime = expiry - created
    const diffDays = Math.ceil(diffTime / (10000 * 60 * 60 * 24))
    return diffDays > 0 ? `${diffDays} day(s)` : 'Expired'
  })()}
</p>

                  </Typography>
                </TabPanel>

                <TabPanel value='2'>
                  <Typography className='flex mx-6 mt-0 flex-col'>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Country:</span> {showcoupon.country}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>State:</span> {showcoupon.state}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>City:</span> {showcoupon.city}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Area:</span> {showcoupon.area}
                    </p>
                  </Typography>
                </TabPanel>

                <TabPanel value='3'>
                  <Typography className='flex mx-6 mt-0 flex-col'>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Expiry Date:</span> {expiryDateFun(showcoupon.expiryDate)}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Redeem Days:</span>
                      {showcoupon.redeemdays?.join(', ')}
                    </p>

                    <p className='m-2'>
                      <span className='font-bold mx-2'>How To Redeem:</span>
                      {showcoupon.how_to_redeem?.join(', ')}
                    </p>

                    <p className='m-2'>
                      <span className='font-bold mx-2'>Terms And Conditions:</span> {showcoupon.terms}
                    </p>
                  </Typography>
                </TabPanel>

                <TabPanel value='4'>
                  <Typography className='flex mx-6 mt-0 flex-col'>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Discount Type:</span> {showcoupon.discountType}
                    </p>
                  </Typography>
                </TabPanel>

                <TabPanel value='5'>
                  <Typography className='flex mx-6 mt-0 flex-col'>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Redeem History:</span>''
                    </p>
                  </Typography>
                </TabPanel>

                <TabPanel value='6'>
                  <Typography className='flex mx-6 mt-0 flex-col'>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>ID:</span> {showcoupon.couponId}
                    </p>
                  
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Name:</span> Ramji
                    </p>
                  
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Country:</span> {""}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>State:</span> {''}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>City:</span> {''}
                    </p>
                    <p className='m-2'>
                      <span className='font-bold mx-2'>Area:</span> {''}
                    </p>
                  </Typography>
                </TabPanel>
              </div>
            </div>
          </TabContext>
        </div>
      </div>
    </div>
  )
}
export default Showcoupon
