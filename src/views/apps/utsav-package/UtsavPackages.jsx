'use client'

import { useEffect, useMemo, useState } from 'react'
import {
    Card,
    CardHeader,
    TablePagination,
    Chip,
    Button,
    Typography,
    Box
} from '@mui/material'
import { useRouter } from 'next/navigation'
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
import TablePaginationComponent from '@components/TablePaginationComponent'
import CustomTextField from '@core/components/mui/TextField'
import ChevronRight from '@menu/svg/ChevronRight'
import styles from '@core/styles/table.module.css'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'

const columnHelper = createColumnHelper()

const fuzzyFilter = (row, columnId, value, addMeta) => {
    const itemRank = rankItem(row.getValue(columnId), value)
    addMeta({ itemRank })
    return itemRank.passed
}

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

const UttsavPackage = () => {
    const router = useRouter()
    const { hasPermission } = useAuth()

    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])

    const handleAdd = () => {
        router.push(`/en/apps/utsav-package/add-new`)
    }


    const columns = useMemo(
        () => [
            columnHelper.display({
                id: 'index',
                header: 'TITLE',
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
            columnHelper.accessor('iMAGE', {
                cell: info => info.getValue(),
                header: 'IMAGE'
            }),
            columnHelper.accessor('VOUCHER', {
                cell: info => info.getValue(),
                header: 'VOUCHER'
            }),
            columnHelper.accessor('PRICE', {
                header: 'PRICE',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('PACKAGE ID', {
                header: 'PACKAGE ID',
                cell: info => {
                    const date = new Date(info.getValue())
                    return date.toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
                }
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
                        {hasPermission('blog_all_blogs:edit') && (
                            <Button
                                size='small'
                                onClick={
                                    row.original.status !== 'ACTIVE'
                                        ? () => handleEdit(row.original._id)
                                        : undefined
                                }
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
                title='Utsav Package'
                action={
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: { xs: 1, sm: 2 },
                            flexDirection: { xs: 'column', sm: 'row' },
                            width: { xs: '100%', sm: 'auto' }
                        }}
                    >
                        <DebouncedInput
                            value={globalFilter ?? ''}
                            onChange={value => setGlobalFilter(String(value))}
                            placeholder='Search all columns...'
                            sx={{
                                width: { xs: '100%', sm: 'auto' },
                                minWidth: { sm: '200px' }
                            }}
                        />
                        {hasPermission('blog_all_blogs:add') && (
                            <Button
                                type='button'
                                variant='contained'
                                color='primary'
                                size='medium'
                                onClick={handleAdd}
                                sx={{
                                    color: 'white',
                                    width: { xs: '100%', sm: 'auto' },
                                    minWidth: { sm: '120px' }
                                }}
                            >
                                Add Package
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

export default UttsavPackage
