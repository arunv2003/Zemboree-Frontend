'use client'

import React, { useEffect, useMemo, useState } from 'react'
import {
    Box,
    Button,
    Card,
    CardHeader,
    CardContent,
    Chip,
    Typography,
    TablePagination,
    MenuItem,
    useTheme
} from '@mui/material'
import Grid from '@mui/material/Grid'
import { ChevronRight } from 'lucide-react'
import classnames from 'classnames'
import { useForm, Controller } from 'react-hook-form'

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
import TablePaginationComponent from '@/components/TablePaginationComponent'
import CustomTextField from '@/@core/components/mui/TextField'
import styles from '@core/styles/table.module.css'
import { useRouter } from 'next/navigation'

// Dummy permissions and actions
const hasPermission = () => true


const productStatusObj = {
    Publish: { title: 'Published', color: 'success' },
    Draft: { title: 'Draft', color: 'warning' },
    Inactive: { title: 'Inactive', color: 'default' }
}

const CouponDiscount = () => {
    const router = useRouter()

    const {
        control,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            couponCode: '',
            discount: '',
            couponType: 'Percentage',
            expireDate: '',
            status: 'Publish',
            orderCreatedBy: ''
        }
    })

    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])

    const onSubmit = data => {

        router.push(`/en/apps/utsav-package/create-order`)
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
                        <Typography className='font-medium' color='text.primary'>
                            {displayIndex}
                        </Typography>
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
                    <Box display='flex' gap={1}>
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
                    </Box>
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
        <div className='min-h-screen p-6 space-y-10'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Card sx={{ p: 4 }}>
                    <CardHeader
                        title={
                            <Typography variant='h4' fontWeight={500} font='bold' marginBottom={5}>
                                Add Discount Code For Package
                            </Typography>
                        }
                        action={
                            <Button
                                variant='contained'
                                type='submit'
                                marginBottom
                            >
                                Add Discount Code
                            </Button>
                        }
                        sx={{
                            pb: 0,
                            '& .MuiCardHeader-action': {
                                marginTop: { xs: 2, sm: 0 },
                                marginBottom: { xs: 2, sm: 0 },
                                marginLeft: { xs: 0, sm: 'auto' },
                                alignSelf: { xs: 'flex-start', sm: 'center' }
                            },
                            // Stack title and button on mobile
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: { xs: 'flex-start', sm: 'center' },
                            '& .MuiCardHeader-content': {
                                width: { xs: '100%', sm: 'auto' }
                            }
                        }}
                    />
                    <CardContent>
                        <Grid container spacing={4}>
                            {/* Coupon Code */}
                            <Grid item xs={12}>
                                <Controller
                                    name='couponCode'
                                    control={control}
                                    rules={{ required: 'Coupon code is required' }}
                                    render={({ field }) => (
                                        <CustomTextField
                                            {...field}
                                            fullWidth
                                            label='Coupon Code'
                                            placeholder='Enter code'
                                            error={!!errors.couponCode}
                                            helperText={errors.couponCode?.message}
                                        />
                                    )}
                                />
                            </Grid>

                            {/* Discount */}
                            <Grid item xs={12}>
                                <Controller
                                    name='discount'
                                    control={control}
                                    rules={{ required: 'Discount is required' }}
                                    render={({ field }) => (
                                        <CustomTextField
                                            {...field}
                                            fullWidth
                                            label='Discount'
                                            placeholder='Enter discount value'
                                            error={!!errors.discount}
                                            helperText={errors.discount?.message}
                                        />
                                    )}
                                />
                            </Grid>

                            {/* Coupon Type */}
                            <Grid item xs={12}>
                                <Controller
                                    name='couponType'
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField {...field} select fullWidth label='Coupon Type'>
                                            <MenuItem value='Percentage'>Percentage</MenuItem>
                                            <MenuItem value='Fixed Amount'>Fixed Amount</MenuItem>
                                            <MenuItem value='Free Shipping'>Free Shipping</MenuItem>
                                        </CustomTextField>
                                    )}
                                />
                            </Grid>

                            {/* Expire Date */}
                            <Grid item xs={12}>
                                <Controller
                                    name='expireDate'
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField
                                            {...field}
                                            fullWidth
                                            label='Expire Date'
                                            type='date'
                                            InputLabelProps={{ shrink: true }}
                                        />
                                    )}
                                />
                            </Grid>

                            {/* Status */}
                            <Grid item xs={12}>
                                <Controller
                                    name='status'
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField {...field} select fullWidth label='Status'>
                                            <MenuItem value='Publish'>Publish</MenuItem>
                                            <MenuItem value='Draft'>Draft</MenuItem>
                                            <MenuItem value='Inactive'>Inactive</MenuItem>
                                            {/* Sir s puchna hai Status kon kon se rahe ge */}
                                        </CustomTextField>
                                    )}
                                />
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </form>

            {/* Table Section */}
            <Card>
                <CardHeader
                    title='All Product Coupons'
                    action={
                        <Box sx={{ minWidth: { xs: '100%', sm: 250 } }}>
                            <DebouncedInput
                                value={globalFilter ?? ''}
                                onChange={value => setGlobalFilter(String(value))}
                                placeholder='Search all columns...'
                            />
                        </Box>
                    }
                    sx={{
                        // Mobile responsive styles for table header
                        '& .MuiCardHeader-action': {
                            marginTop: { xs: 2, sm: 0 },
                            marginLeft: { xs: 0, sm: 'auto' },
                            width: { xs: '100%', sm: 'auto' }
                        },
                        flexDirection: { xs: 'column', sm: 'row' },
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        '& .MuiCardHeader-content': {
                            width: { xs: '100%', sm: 'auto' }
                        }
                    }}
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
    )
}

export default CouponDiscount
