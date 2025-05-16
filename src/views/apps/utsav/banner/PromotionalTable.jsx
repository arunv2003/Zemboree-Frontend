import React from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
// React Imports
import { useState } from 'react'
import EditModal from './EditModal'


function PromotionalTable({ handleClickOpen, handleEditOpen }) {





    return (
        <>

            <button onClick={handleEditOpen}>Open</button>
         

            {/* table */}

            <TableContainer className='shadow p-4 overflow'>
                <div className='flex justify-end m-2 mx-4'>
                    <Button variant='contained' onClick={handleClickOpen} >Add</Button>
                </div>
                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>

                            <TableCell className='p-2'>
                                <TableSortLabel>
                                    ID
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel>
                                    App Banner
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel>
                                    Web Banner
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>Category</TableCell>
                            <TableCell className='p-2'>State</TableCell>
                            <TableCell className='p-2'>City</TableCell>
                            <TableCell className='p-2'>Area</TableCell>
                            <TableCell className='p-2'>Google Cordinates</TableCell>
                            <TableCell className='p-2'>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>


                        <TableRow key={""} className='border-b'>
                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                <div className='font-medium'>hey</div>
                            </TableCell>
                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>

                            </TableCell>

                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    )
}

export default PromotionalTable
