'use client'
import React, { useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import Link from '@/components/Link'
import PaginationRounded from '../master/pagination'

function Historytable({ id }) {


    const data = [
        {
            user_id: 1,
            user_name: "shyam",
            code_by_redeem: "24sjhns",
            date_of_redeem: "05/05/2025"
        },
        {
            user_id: 2,
            user_name: "Ramji",
            code_by_redeem: "2sjnjdnji",
            date_of_redeem: "05/05/2025"
        },
        {
            user_id: 3,
            user_name: "shyam1",
            code_by_redeem: "sbnjsnj",
            date_of_redeem: "05/05/2025"
        },
        {
            user_id: 4,
            user_name: "shyam2",
            code_by_redeem: "2njsjnj",
            date_of_redeem: "05/05/2025"
        },

    ]


    // pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 2; // or whatever number of rows per page you want

    const paginatedData = [...data]
        .reverse()
        .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);







    return (
        <div>


            <div>


                <div className='m-2'>
                    <p><span className='mr-2 font-bold'>Redeem History:</span>"coupon name"</p>
                </div>

                <TableContainer>
                    <Table className={tableStyles.table}>
                        <TableHead>
                            <TableRow>

                                <TableCell className='p-2'>
                                    <TableSortLabel>
                                        User ID
                                    </TableSortLabel>
                                </TableCell>

                                <TableCell className='p-2'>
                                    <TableSortLabel>
                                        Users name
                                    </TableSortLabel>
                                </TableCell>

                                <TableCell className='p-2'>
                                    <TableSortLabel>
                                        Code by Redeem
                                    </TableSortLabel>
                                </TableCell>

                                <TableCell className='p-2'>Date Of Redeem</TableCell>

                            </TableRow>
                        </TableHead>
                        {paginatedData.map((item, index) =>
                            <TableBody>


                                <TableRow key={index} className='border-b'>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{item.user_id}</div>
                                    </TableCell>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{item.user_name}</div>
                                    </TableCell>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{item.code_by_redeem}</div>
                                    </TableCell>
                                    <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                        <div className='font-medium'>{item.date_of_redeem}</div>
                                    </TableCell>

                                </TableRow>
                            </TableBody>
                        )}
                    </Table>
                </TableContainer>
            </div>
            <div className='flex justify-end m-4'>
                <PaginationRounded
                    count={Math.ceil(data.length / itemsPerPage)}
                    page={currentPage}
                    onChange={(event, value) => setCurrentPage(value)}
                />

            </div>

        </div>
    )
}

export default Historytable
