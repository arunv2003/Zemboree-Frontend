'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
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
import OptionMenu from '@core/components/option-menu'

// Icon Imports
import ChevronRight from '@menu/svg/ChevronRight'

// Style Imports
import styles from '@core/styles/table.module.css'

// Data Imports
import defaultData from '@/views/react-table/data'
import { Box, color } from '@mui/system'




import { Button, Typography } from '@mui/material'
import { toast } from 'react-toastify'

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
    ACTIVE: { title: 'ACTIVE', color: 'success' },
    INACTIVE: { title: 'INACTIVE', color: 'error' },
    PENDING: { title: 'PENDING', color: 'warning' }
}

const TicketList = () => {
    const router = useRouter()

    useEffect(() => {
        blogList()
    }, [])

    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])

    // Fetching blog list and sorting by createdAt
    const blogList = async () => {

        const sortedData = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setData(sortedData)
    }





    const NewTicket = () => {

    }




    const columns = useMemo(
        () => [
            columnHelper.display({
                id: 'index',
                header: 'Tickets Code',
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
            columnHelper.accessor('Subject', {
                cell: info => info.getValue(),
                header: 'Subject'
            }),
            columnHelper.accessor('Request Name', {
                cell: info => info.getValue(),
                header: 'Request Name'
            }),
            columnHelper.accessor('Date Created', {
                header: 'Date Created',
                cell: info => {
                    info.getValue()

                }
            }),

            columnHelper.accessor('Last Reply', {
                header: 'Last Reply',
                cell: info => {
                    const date = new Date(info.getValue())
                    return date.toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
                }
            }),

            columnHelper.accessor('Assign To', {
                header: 'Assign To',
                cell: info => info.getValue()

            }),
            columnHelper.accessor('Priority', {
                header: 'Priority',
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
                    <div className='flex items-center w-full'>
                        <Button
                            size='small'
                            onClick={row.original.status !== 'ACTIVE' ? () => handleEdit(row.original._id) : undefined}
                            disabled={row.original.status === 'ACTIVE'}
                        >
                            <i className='tabler-edit' />
                        </Button>
                        <Button size='small' color='error' onClick={() => handleDelete(row.original._id)}>
                            <i className='tabler-trash' />
                        </Button>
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
        <Card className='w-full'>
            <CardHeader

                action={
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <DebouncedInput
                            value={globalFilter ?? ''}
                            onChange={value => setGlobalFilter(String(value))}
                            placeholder='Start typing to Search '
                        />
                        <Button type='button' variant='contained' sx={{ color: 'white' }} size='medium' onClick={NewTicket}>
                            NEW TICKET
                        </Button>
                    </Box>
                }
            />

            <div className='overflow-x-auto '>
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

export default TicketList
