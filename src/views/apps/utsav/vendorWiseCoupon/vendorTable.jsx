'use client'
import React, { useEffect, useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import Link from '@/components/Link'
import { Pencil } from 'lucide-react'

import Grid from '@mui/material/Grid2'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import VendorWiseCouponRoute from '@/services/utsav/managecoupon/vendor.services'
import PaginationRounded from '../master/pagination'

function VendorTable({ vendordata, setvendordata }) {



    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // or whatever number of rows per page you want


    const paginatedData = [...vendordata]
        .reverse()
        .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);



    const [search, setsearch] = useState({});
    console.log(vendordata, "jeu")

    const onsearch = (e) => {
        setsearch({ [e.target.name]: e.target.value });
        console.log(search);
        SearchFun();
    }

    // search
    useEffect(() => {
        if (search.search) {
            SearchFun();
        }
    }, [search]);




    // formate date
    const expiryDateFun = (ExpiryDate) => {
        const date = new Date(ExpiryDate);
        const formattedDate = date.toLocaleDateString('en-GB'); // This formats it as dd/mm/yyyy
        return formattedDate
        // console.log(formattedDate)
    }

    const SearchFun = async () => {
        const data = await VendorWiseCouponRoute.getSearchCoupons(search);
        // console.log(data, 'heyss');
        setvendordata(data.data)
    }


    return (
        <>
            <div className='shadow p-4'>


                <div className='mx-2 my-2'>
                    <h3>Vendor Wise Coupons</h3>
                </div>

                <div className='flex m-2 my-3'>
                    <Grid size={{ xs: 12, md: 2 }}>
                        <CustomTextField id='form-props-search'
                            label='Search field'
                            name='search'
                            onChange={onsearch}
                            type='search'

                        />
                    </Grid>
                </div>


                <TableContainer>
                    <Table className={tableStyles.table}>
                        <TableHead>
                            <TableRow>

                                <TableCell className='p-2'>
                                    <TableSortLabel>
                                        Business Id
                                    </TableSortLabel>
                                </TableCell>

                                <TableCell className='p-2'>
                                    <TableSortLabel>
                                        Business Name
                                    </TableSortLabel>
                                </TableCell>

                                <TableCell className='p-2'>
                                    <TableSortLabel>
                                        Total Active Coupons
                                    </TableSortLabel>
                                </TableCell>
                                <TableCell className='p-2'>
                                    <TableSortLabel>
                                        Last Added Coupon Date
                                    </TableSortLabel>
                                </TableCell>


                                <TableCell className='p-2'>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedData.map((item, index) =>

                                <TableRow key={index} className='border-b'>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{item.businessInfo.vendorId}</div>
                                    </TableCell>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{item.businessInfo.companyInfo.companyName}</div>
                                    </TableCell>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{item.totalActiveCoupons}</div>
                                    </TableCell>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{expiryDateFun(item.lastAddedCoupon)}</div>
                                    </TableCell>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>

                                        <Link href={`/apps/utsav/vendorwiseallcoupons/${item._id}`} passHref>
                                            {/* <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                                         */}
                                            <Button variant='contained' size='small'>View All Coupons</Button>
                                        </Link>

                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>

                    <div className='flex justify-between items-center m-4'>
                        <div className='text-sm text-gray-600'>
                            Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, vendordata.length)} of {vendordata.length} entries
                        </div>
                        <PaginationRounded
                            count={Math.ceil(vendordata.length / itemsPerPage)}
                            page={currentPage}
                            onChange={(event, value) => setCurrentPage(value)}
                        />
                    </div>


                </TableContainer>
            </div>
        </>
    )
}

export default VendorTable
