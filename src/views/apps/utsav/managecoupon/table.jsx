'use client'
import React, { useEffect, useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Chip, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import CouponRoute from '@/services/utsav/managecoupon/manage'
import { toast } from 'react-toastify'
import Link from '@/components/Link'
import PaginationRounded from '../master/pagination'
import Grid from '@mui/material/Grid2'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import { useAccordion } from '@material-tailwind/react'
import { useAuth } from '@/contexts/AuthContext'

function CouponTable({ statusStyles, coupondata, setcoupondata, getcoupon }) {
  const [Search, setsearch] = useState({});
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState('couponId');
  const { hasPermission } = useAuth();
  // Sorting function
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  // Sort data
  const sortedData = React.useMemo(() => {
    return [...coupondata].sort((a, b) => {
      if (a[orderBy] < b[orderBy]) {
        return order === 'asc' ? -1 : 1;
      }
      if (a[orderBy] > b[orderBy]) {
        return order === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [coupondata, order, orderBy]);

  const onsearch = async (e) => {
    setsearch({ [e.target.name]: e.target.value });
    // console.log(Search)
  }

  const Searchfun = async () => {
    const searchValue = Search?.search?.trim();

    try {
      let res;

      if (searchValue) {
        // Search mode
        res = await CouponRoute.getsearch(Search);
      } else {
        // Reset to full list when input is cleared
        res = await CouponRoute.getCoupon();
      }

      setcoupondata(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    Searchfun()
  }, [Search]);

  // delete voucher
  const deleteid = async id => {
    let response = await CouponRoute.deleteData(id)
    getcoupon()
    toast.error('Coupon Deleted')
  }

  const getShortDay = () => {
    const dayMap = ["sun", "mon", "tues", "wed", "thurs", "fri", "sat"];
    return dayMap[new Date().getDay()];
  };

  // format date
  const expiryDateFun = (ExpiryDate) => {
    const date = new Date(ExpiryDate);
    const formattedDate = date.toLocaleDateString('en-GB');
    return formattedDate
  }

  // pagination 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const paginatedData = sortedData
    .reverse()
    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // console.log(paginatedData, "hiii");
  return (
    <>
      <div className='shadow p-4'>
        <div className='flex justify-between'>
          <div className='flex m-2'>
            <Grid size={{ xs: 12, md: 2 }}>
              <CustomTextField
                name="search"
                id='form-props-search'
                label='Search field'
                onChange={onsearch}
                type='search' />
            </Grid>
          </div>
          <div className='flex justify-end m-5'>
            <Link href="/apps/utsav/managecoupon/addcoupon" passHref>
              <Button variant="contained">
                Add Utsav
              </Button>
            </Link>
          </div>
        </div>
        <TableContainer>
          <Table className={tableStyles.table}>
            <TableHead>
              <TableRow>
                <TableCell className='p-2'>
                  <TableSortLabel
                    active={orderBy === 'couponId'}
                    direction={orderBy === 'couponId' ? order : 'asc'}
                    onClick={() => handleRequestSort('couponId')}
                  >
                    Coupon ID
                  </TableSortLabel>
                </TableCell>

                <TableCell className='p-2'>
                  <TableSortLabel
                    active={orderBy === 'title'}
                    direction={orderBy === 'title' ? order : 'asc'}
                    onClick={() => handleRequestSort('title')}
                  >
                    Title
                  </TableSortLabel>
                </TableCell>

                <TableCell className='p-2'>
                  <TableSortLabel
                    active={orderBy === 'BusinessName'}
                    direction={orderBy === 'BusinessName' ? order : 'asc'}
                    onClick={() => handleRequestSort('BusinessName')}
                  >
                    Business Name
                  </TableSortLabel>
                </TableCell>

                <TableCell className='p-2'>
                  <TableSortLabel
                    active={orderBy === 'category'}
                    direction={orderBy === 'category' ? order : 'asc'}
                    onClick={() => handleRequestSort('category')}
                  >
                    Category
                  </TableSortLabel>
                </TableCell>

                <TableCell className='p-2'>
                  <TableSortLabel
                    active={orderBy === 'createdAt'}
                    direction={orderBy === 'createdAt' ? order : 'asc'}
                    onClick={() => handleRequestSort('createdAt')}
                  >
                    Created Date
                  </TableSortLabel>
                </TableCell>

                <TableCell className='p-2'>
                  <TableSortLabel
                    active={orderBy === 'expiryDate'}
                    direction={orderBy === 'expiryDate' ? order : 'asc'}
                    onClick={() => handleRequestSort('expiryDate')}
                  >
                    Expiry Date
                  </TableSortLabel>
                </TableCell>

                <TableCell className='p-2'>
                  <TableSortLabel
                    active={orderBy === 'status'}
                    direction={orderBy === 'status' ? order : 'asc'}
                    onClick={() => handleRequestSort('status')}
                  >
                    Status
                  </TableSortLabel>
                </TableCell>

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
                    <div className='font-medium'>{item.BusinessName}</div>
                  </TableCell>
                  <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                    <div className='font-medium'>{item.vouchertype?.vouchertype}</div>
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
                  <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                    {item.status === "ACTIVE" ? (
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
                    {hasPermission("utsav_manage_utsav:view") && <Link href={`/apps/utsav/managecoupon/showcoupon/${item._id}`} passHref>
                      <Eye className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                    </Link>}

                    {hasPermission("utsav_manage_utsav:edit") && (
                      (item.status !== "ACTIVE" || item.status === "PENDING" || item.status === "EXPIRED") ? (
                        <Link href={`/apps/utsav/managecoupon/edit/${item._id}`} passHref>
                          <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                        </Link>
                      ) : (
                        <span className='cursor-not-allowed'>
                          <Pencil className='text-gray-600 size-5' />
                        </span>
                      )
                    )}

                    {/* {(!item.status === "ACTIVE" || item.status === "PENDING") ? <Link href={`/apps/utsav/managecoupon/edit/${item._id}`} passHref>
                      <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                    </Link> : <Link passHref disabled>
                      <Pencil className='text-gray-600 size-5 cursor-pointer hover:scale-110 transition' />
                    </Link>} */}

                    {hasPermission("utsav_manage_utsav:delete") && (
                      (item.status !== "ACTIVE" || item.status === "PENDING" || item.status === "EXPIRED") ? (
                        <Trash2
                          className='text-red-500 size-5 cursor-pointer mb-2 hover:scale-110 transition'
                          onClick={() => deleteid(item._id)}
                        />
                      ) : (
                        <span className='cursor-not-allowed'>
                          <Trash2 className='text-gray-600 size-5 hover:scale-110 transition' />
                        </span>
                      )
                    )}

                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <div className='flex justify-between items-center m-4'>
          <div className='text-sm text-gray-600'>
            Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, coupondata.length)} of {coupondata.length} entries
          </div>
          <PaginationRounded
            count={Math.ceil(coupondata.length / itemsPerPage)}
            page={currentPage}
            onChange={(event, value) => setCurrentPage(value)}
          />
        </div>

      </div>
    </>
  )
}

export default CouponTable
