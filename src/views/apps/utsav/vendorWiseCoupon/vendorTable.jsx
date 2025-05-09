'use client'
import React, { useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import Link from '@/components/Link'
import { Pencil } from 'lucide-react'

import Grid from '@mui/material/Grid2'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

function VendorTable({ vendordata }) {

    const [search, setsearch] = useState({});
    console.log(vendordata, "jeu")

    const onsearch = (e) => {
        setsearch({ ...search, [e.target.name]: e.target.value });
        console.log(search);
    }

    // search



    // formate date
    const expiryDateFun = (ExpiryDate) => {
        const date = new Date(ExpiryDate);
        const formattedDate = date.toLocaleDateString('en-GB'); // This formats it as dd/mm/yyyy
        return formattedDate
        // console.log(formattedDate)
    }


    return (
        <>

            <div className='text-center p-4'>
                <h2>Vendor Wise Coupons</h2>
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
                        {vendordata.map((item, index) =>

                            <TableRow key={index} className='border-b'>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                    <div className='font-medium'>{item._id}</div>
                                </TableCell>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                    <div className='font-medium'>hey</div>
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
                                        <button className='rounded'>view all coupons</button>
                                    </Link>

                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>


            </TableContainer>

        </>
    )
}

export default VendorTable
