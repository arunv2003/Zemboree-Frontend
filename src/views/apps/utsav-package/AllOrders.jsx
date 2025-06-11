'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'

import { useRouter } from 'next/navigation'

// Third-party Imports
import classnames from 'classnames'
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    flexRender,
    createColumnHelper
} from '@tanstack/react-table'
import { rankItem } from '@tanstack/match-sorter-utils'

// Component Imports
import TablePaginationComponent from '@components/TablePaginationComponent'
import CustomTextField from '@core/components/mui/TextField'

// Icon Imports
import ChevronRight from '@menu/svg/ChevronRight'

// Style Imports
import styles from '@core/styles/table.module.css'

// Data Imports

import { Box, color } from '@mui/system'

// Api Calls

import { Button, Typography } from '@mui/material'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'

// Column Definitions
const columnHelper = createColumnHelper()

const fuzzyFilter = (row, columnId, value, addMeta) => {
    const itemRank = rankItem(row.getValue(columnId), value)
    addMeta({ itemRank })
    return itemRank.passed
}

// Debounced input for global search
const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
    const [value, setValue] = useState(initialValue)

    useEffect(() => {
        setValue(initialValue)
    }, [initialValue])

    useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(value)
        }, debounce)

        return () => clearTimeout(timeout)
    }, [value])

    return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const productStatusObj = {
    Enabled: { title: 'Enabled', color: 'success' },
    Disable: { title: 'Disable', color: 'error' }
}

const AllOrders = () => {
    const router = useRouter()
    const { hasPermission } = useAuth()

    useEffect(() => {
        blogList()
    }, [])

    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])

    // Fetching blog list and sorting by createdAt
    const blogList = async () => {
        // const res = await blogService.getBlog()
        // console.log(res.data)
        // const sortedData = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        // setData(sortedData)
    }

    const handleDelete = async id => {
        // try {
        //     const res = await blogService.deleteBlog(id)
        //     toast.success(res.message || 'Blog deleted successfully')
        //     blogList()
        // } catch (error) {
        //     toast.error('Failed to delete blog')
        // }
    }

    const handleAdd = () => {
        router.push(`/en/apps/utsav-package/add-new`)
    }

    const columns = useMemo(
        () => [
            columnHelper.display({
                id: 'orderId',
                header: 'ORDER ID',
                cell: ({ table, row }) => {
                    const pageIndex = table.getState().pagination.pageIndex
                    const pageSize = table.getState().pagination.pageSize
                    const rowsInPage = table.getRowModel().rows
                    const currentRowIndex = rowsInPage.findIndex(r => r.id === row.id)
                    const displayIndex = pageIndex * pageSize + currentRowIndex + 1
                    return (
                        <div className='flex items-center gap-3'>
                            <Typography className='font-medium' color='text.primary'>
                                {displayIndex}
                            </Typography>
                        </div>
                    )
                }
            }),
            columnHelper.accessor('user Id', {
                cell: info => info.getValue(),
                header: 'USER ID'
            }),
            columnHelper.accessor('package name', {
                cell: info => info.getValue(),
                header: 'PACKAGE NAME'
            }),
            columnHelper.accessor('payment gateway', {
                header: 'PAYMENT GATEWAY',
                cell: info => info.getValue()
            }),

            columnHelper.accessor('transaction Id', {
                header: 'TRANSACTION ID',
                cell: info => {
                    const date = new Date(info.getValue())
                    return date.toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
                }
            }),

            columnHelper.accessor('payment date', {
                header: 'PAYMENT DATE',
                cell: info => {
                    const date = new Date(info.getValue())
                    return date.toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
                }
            }),
            columnHelper.accessor('created by', {
                header: 'CREATED BY',
                cell: info => info.getValue()
            }),

            columnHelper.accessor('payment status', {
                header: 'PAYMENT STATUS',
                cell: ({ row }) => {
                    const status = row.original.status
                    const statusData = productStatusObj[status]

                    return statusData ? (
                        <Chip label={statusData.title} variant='tonal' color={statusData.color} size='small' />
                    ) : (
                        <Chip label='Unknown' variant='outlined' color='default' size='small' />
                    )
                }
            }),
            columnHelper.accessor('actions', {
                header: 'Actions',
                cell: ({ row }) => (
                    <div className='flex items-center'>
                        {hasPermission('blog_all_blogs:edit') && (
                            <Button
                                size='small'
                                onClick={row.original.status !== 'ACTIVE' ? () => handleEdit(row.original._id) : undefined}
                                disabled={row.original.status === 'ACTIVE'}
                            >
                                <i className='tabler-edit' />
                            </Button>
                        )}
                        {hasPermission('blog_all_blogs:delete') && (
                            <Button size='small' color='error' onClick={() => handleDelete(row.original._id)}>
                                <i className='tabler-trash' />
                            </Button>
                        )}
                    </div>
                ),

                enableSorting: false
            })
        ],
        []
    )

    const table = useReactTable({
        data,
        columns,
        filterFns: { fuzzy: fuzzyFilter },
        state: { globalFilter },
        onGlobalFilterChange: setGlobalFilter,
        globalFilterFn: fuzzyFilter,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            sorting: [{ id: 'createdAt', desc: true }]
        }
    })

    return (
        <Card>
            <CardHeader
                title='All Orders List'
                action={
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <DebouncedInput
                            value={globalFilter ?? ''}
                            onChange={value => setGlobalFilter(String(value))}
                            placeholder='Search all columns...'
                        />
                        {hasPermission('blog_all_blogs:add') && (
                            <Button type='button' variant='contained' sx={{ color: 'white' }} size='medium' onClick={handleAdd}>
                                Add New
                            </Button>
                        )}
                    </Box>
                }
            />

            <div className='overflow-x-auto'>
                <table className={styles.table}>
                    <thead>
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th key={header.id}>
                                        {header.isPlaceholder ? null : (
                                            <div
                                                className={classnames({
                                                    'flex items-center': header.column.getIsSorted(),
                                                    'cursor-pointer select-none': header.column.getCanSort()
                                                })}
                                                onClick={header.column.getToggleSortingHandler()}
                                            >
                                                {flexRender(header.column.columnDef.header, header.getContext())}
                                                {{
                                                    asc: <ChevronRight fontSize='1.25rem' className='-rotate-90' />,
                                                    desc: <ChevronRight fontSize='1.25rem' className='rotate-90' />
                                                }[header.column.getIsSorted()] ?? null}
                                            </div>
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    {table.getFilteredRowModel().rows.length === 0 ? (
                        <tbody>
                            <tr>
                                <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                                    No data available
                                </td>
                            </tr>
                        </tbody>
                    ) : (
                        <tbody>
                            {table.getRowModel().rows.map(row => (
                                <tr key={row.id}>
                                    {row.getVisibleCells().map(cell => (
                                        <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    )}
                </table>
            </div>
            <TablePagination
                component={() => <TablePaginationComponent table={table} />}
                count={table.getFilteredRowModel().rows.length}
                rowsPerPage={table.getState().pagination.pageSize}
                page={table.getState().pagination.pageIndex}
                onPageChange={(_, page) => {
                    table.setPageIndex(page)
                }}
            />
        </Card>
    )
}

export default AllOrders
