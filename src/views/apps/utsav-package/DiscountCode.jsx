'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { Box, Button, Card, CardHeader, Chip, Typography, TablePagination } from '@mui/material'
import { ChevronDown, ChevronRight } from 'lucide-react'
import classnames from 'classnames'
import TablePaginationComponent from '@/components/TablePaginationComponent'
import CustomTextField from '@/@core/components/mui/TextField'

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
import styles from '@core/styles/table.module.css'

// Dummy permissions and handlers — replace with real logic
const hasPermission = () => true
const handleEdit = id => console.log('Edit:', id)
const handleDelete = id => console.log('Delete:', id)
const productStatusObj = {
    Publish: { title: 'Published', color: 'success' },
    Draft: { title: 'Draft', color: 'warning' },
    Inactive: { title: 'Inactive', color: 'default' }
}

const CouponDiscount = ({ onsuccess, getData }) => {
    const [formData, setFormData] = useState({
        couponCode: '',
        discount: '',
        couponType: 'Percentage',
        expireDate: '',
        status: 'Publish'
    })

    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleSubmit = () => {
        console.log('Form submitted:', formData)
        // Add your submission logic here
    }

    const columnHelper = createColumnHelper()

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
        }, [value, debounce, onChange])

        return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
    }

    const columns = useMemo(
        () => [
            columnHelper.display({
                id: 'ID',
                header: 'ID',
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
            columnHelper.accessor('CODE', {
                cell: info => info.getValue(),
                header: 'CODE'
            }),
            columnHelper.accessor('DISCOUNT', {
                cell: info => info.getValue(),
                header: 'DISCOUNT'
            }),
            columnHelper.accessor('EXPIRE DATE', {
                header: 'EXPIRE DATE',
                cell: info => info.getValue()
            }),

            columnHelper.accessor('status', {
                header: 'Status',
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
                        {hasPermission('edit') && (
                            <Button
                                size='small'
                                onClick={row.original.status !== 'ACTIVE' ? () => handleEdit(row.original._id) : undefined}
                                disabled={row.original.status === 'ACTIVE'}
                            >
                                <i className='tabler-edit' />
                            </Button>
                        )}
                        {hasPermission('delete') && (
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

    const fuzzyFilter = (row, columnId, value, addMeta) => {
        const itemRank = rankItem(row.getValue(columnId), value)
        addMeta({ itemRank })
        return itemRank.passed
    }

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
        <div className='min-h-screen  p-6 space-y-10'>
            {/* Add New Coupon Form */}
            <Box display='flex' justifyContent='center'>
                <Card sx={{ width: '100%', p: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Typography variant='h6' fontWeight={600}>
                            Add New Coupon
                        </Typography>
                        <Button variant='contained' onClick={handleSubmit} sx={{ ml: 2 }}>
                            Add New Coupon
                        </Button>
                    </Box>

                    <Box display='flex' flexDirection='column' gap={3}>
                        {/* Coupon Code */}
                        <Box display='flex' flexDirection='column' gap={1}>
                            <Typography variant='subtitle2' fontWeight={500}>
                                Coupon Code <span style={{ color: 'red' }}>*</span>
                            </Typography>
                            <input
                                type='text'
                                placeholder='Code'
                                value={formData.couponCode}
                                onChange={e => handleInputChange('couponCode', e.target.value)}
                                className='w-full border rounded px-3 py-2'
                            />
                        </Box>

                        {/* Discount */}
                        <Box display='flex' flexDirection='column' gap={1}>
                            <Typography variant='subtitle2' fontWeight={500}>
                                Discount <span style={{ color: 'red' }}>*</span>
                            </Typography>
                            <input
                                type='text'
                                placeholder='Discount'
                                value={formData.discount}
                                onChange={e => handleInputChange('discount', e.target.value)}
                                className='w-full border rounded px-3 py-2'
                            />
                        </Box>

                        {/* Coupon Type */}
                        <Box display='flex' flexDirection='column' gap={1}>
                            <Typography variant='subtitle2' fontWeight={500}>
                                Coupon Type
                            </Typography>
                            <select
                                value={formData.couponType}
                                onChange={e => handleInputChange('couponType', e.target.value)}
                                className='w-full border rounded px-3 py-2'
                            >
                                <option value='Percentage'>Percentage</option>
                                <option value='Fixed Amount'>Fixed Amount</option>
                                <option value='Free Shipping'>Free Shipping</option>
                            </select>
                        </Box>

                        {/* Expire Date */}
                        <Box display='flex' flexDirection='column' gap={1}>
                            <Typography variant='subtitle2' fontWeight={500}>
                                Expire Date
                            </Typography>
                            <input
                                type='date'
                                value={formData.expireDate}
                                onChange={e => handleInputChange('expireDate', e.target.value)}
                                className='w-full border rounded px-3 py-2'
                            />
                        </Box>

                        {/* Status */}
                        <Box display='flex' flexDirection='column' gap={1}>
                            <Typography variant='subtitle2' fontWeight={500}>
                                Status
                            </Typography>
                            <select
                                value={formData.status}
                                onChange={e => handleInputChange('status', e.target.value)}
                                className='w-full border rounded px-3 py-2'
                            >
                                <option value='Draft'>Active</option>
                                <option value='Inactive'>Inactive</option>
                            </select>
                        </Box>

                        {/* Submit Button aligned right */}
                        <Box display='flex' justifyContent='flex-end'></Box>
                    </Box>
                </Card>
            </Box>

            {/* Table Section */}
            <div className='overflow-x-auto'>
                <Card>
                    <CardHeader
                        title='All Product Coupons'
                        sx={{
                            '& .MuiCardHeader-action': {
                                alignSelf: { xs: 'stretch', sm: 'center' },
                                mt: { xs: 2, sm: 0 },
                                ml: { xs: 0, sm: 2 }
                            }
                        }}
                        action={
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: { xs: 1, sm: 2 },
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    width: { xs: '100%', sm: 'auto' },
                                    alignItems: { xs: 'stretch', sm: 'center' }
                                }}
                            >
                                <Box
                                    sx={{
                                        width: { xs: '100%', sm: 'auto' },
                                        minWidth: { sm: '250px' }
                                    }}
                                >
                                    <DebouncedInput
                                        value={globalFilter ?? ''}
                                        onChange={value => setGlobalFilter(String(value))}
                                        placeholder='Search all columns...'
                                        style={{
                                            width: '80%'
                                        }}
                                    />
                                </Box>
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
                            <tbody>
                                {table.getFilteredRowModel().rows.length === 0 ? (
                                    <tr>
                                        <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                                            No data available
                                        </td>
                                    </tr>
                                ) : (
                                    table.getRowModel().rows.map(row => (
                                        <tr key={row.id}>
                                            {row.getVisibleCells().map(cell => (
                                                <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                                            ))}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <TablePagination
                        component={() => <TablePaginationComponent table={table} />}
                        count={table.getFilteredRowModel().rows.length}
                        rowsPerPage={table.getState().pagination.pageSize}
                        page={table.getState().pagination.pageIndex}
                        onPageChange={(_, page) => table.setPageIndex(page)}
                    />
                </Card>
            </div>
        </div>
    )
}

export default CouponDiscount
//
