'use client'
import React, { useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Chip, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import CouponRoute from '@/services/utsav/managecoupon/manage'
import { toast } from 'react-toastify'
import Link from '@/components/Link'
import PaginationRounded from '../master/pagination'

function CouponTable({ statusStyles, coupondata, setcoupondata, getcoupon }) {
  // delete voucher

  const deleteid = async id => {
    let response = await CouponRoute.deleteData(id)
    getcoupon()
    toast.error('Coupon Deleted')
    // fetchData();
  }

  const getShortDay = () => {
    const dayMap = ["sun", "mon", "tues", "wed", "thurs", "fri", "sat"];
    return dayMap[new Date().getDay()];
  };


  // formate date
  const expiryDateFun = (ExpiryDate) => {
    const date = new Date(ExpiryDate);
    const formattedDate = date.toLocaleDateString('en-GB'); // This formats it as dd/mm/yyyy
    return formattedDate
    // console.log(formattedDate)
  }


  // pagination 

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // or whatever number of rows per page you want

  const paginatedData = [...coupondata]
    .reverse()
    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);





  // console.log(coupondata);
  return (
    <>
      <TableContainer>
        <Table className={tableStyles.table}>
          <TableHead>
            <TableRow>
              <TableCell className='p-2'>
                <TableSortLabel>Coupon ID</TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel>Title</TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel>Business Name</TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>Category</TableCell>
              <TableCell className='p-2'>Created Date</TableCell>
              <TableCell className='p-2'>Expiry Date</TableCell>
              <TableCell className='p-2'>Status</TableCell>
              <TableCell className='p-2'>Click To Redeem</TableCell>
              <TableCell className='p-2'>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((item, index) => (
              <TableRow key={index} className='border-b'>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <div className='font-medium'>{item.couponId}</div>
                </TableCell>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <div className='font-medium'>{item.title}</div>
                </TableCell>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <div className='font-medium'>{item.businessname}</div>
                </TableCell>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <div className='font-medium'>{item.category}</div>
                </TableCell>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <div className='font-medium'>{expiryDateFun(item.createdAt)}</div>
                </TableCell>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>

                  <div className='font-medium'>{expiryDateFun(item.expiryDate)}</div>
                </TableCell>

                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  <Chip label={item.status} color={statusStyles[item.status]} variant='tonal' />
                </TableCell>

                {/* <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  {(item.status == "Active") ? <Link href={`/apps/utsav/managecoupon/redeemhistory/${item._id}`} passHref>
                    <Button variant="contained">
                      Redeem {item.redeemdays}
                    </Button>
                  </Link> : ''}

                </TableCell> */}

                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                  {item.status === "Active" ? (
                    <Link href={`/apps/utsav/managecoupon/redeemhistory/${item._id}`} passHref>
                      <Button
                        variant="contained"
                        disabled={new Date(item.expiryDate) < new Date()}
                      >
                        Redeem
                      </Button>
                    </Link>
                  ) : <Link >
                    <Button
                      variant="contained"
                      disabled
                    >
                      Redeem
                    </Button>
                  </Link>}
                </TableCell>





                <TableCell className='px-4 py-2 flex items-center gap-3'>


                  <Link href={`/apps/utsav/managecoupon/showcoupon/${item._id}`} passHref>
                    <Eye className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                  </Link>

                  <Link href={`/apps/utsav/managecoupon/edit/${item._id}`} passHref>
                    <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                  </Link>


                  <Trash2
                    className='text-red-500 size-5 cursor-pointer mb-2 hover:scale-110 transition'
                    onClick={() => {
                      deleteid(item._id)
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>


      <div className='flex justify-end m-4'>
        <PaginationRounded
          count={Math.ceil(coupondata.length / itemsPerPage)}
          page={currentPage}
          onChange={(event, value) => setCurrentPage(value)}
        />

      </div>

    </>
  )
}

export default CouponTable
