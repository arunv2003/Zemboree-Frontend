'use client'

import { useState } from 'react'
import {
    Card,
    Tooltip
} from '@mui/material'

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable
} from '@tanstack/react-table'

import styles from '@core/styles/table.module.css'
import { title } from 'valibot'

const columnHelper = createColumnHelper()

const Savepost = () => {
    const [data, setData] = useState([
        {
            title: "ccccc",
            postId:"111222",
            presentid: "1234567654",
            date: "10/09/8004", 
        }
    ])

    const columns = [
        columnHelper.accessor('title', {
            header: 'Title',
            cell: info => info.getValue()
        }),
        columnHelper.accessor('postId', {
            header: 'Post Id',
            cell: info => info.getValue()
        }),
        columnHelper.accessor('presentid', {
            header: 'Present Id',
            cell: info => info.getValue()
        }),
        columnHelper.accessor('date', {
            header: 'Save Date',
            cell: info => info.getValue()
        }),
       
        columnHelper.display({
            id: 'action',
            header: 'Action',
            cell: ({ row }) => (
                <div className='flex items-center '>
                    <Tooltip title="Delete" placement="top-end">
                        <i
                            className='tabler-trash text-red-500 text-2xl cursor-pointer'
                            onClick={() => console.log('Delete:', row.original)}
                        />
                    </Tooltip>
                </div>
            )
        })
    ]

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel()
    })

    return (
        <Card className='shadow-none'>
            <div className='overflow-x-auto'>
                <table className={styles.table}>
                    <thead>
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th key={header.id}>
                                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map(row => (
                            <tr key={row.id} className='text-start' >
                                {row.getVisibleCells().map(cell => (
                                    <td key={cell.id} >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    )
}

export default Savepost
