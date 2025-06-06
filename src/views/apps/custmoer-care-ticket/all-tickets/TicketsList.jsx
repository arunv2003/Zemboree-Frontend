'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'
import { Box, Button } from '@mui/material'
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
import allTicketService from '@/services/custmore-care-ticket/allTicketService'
import { toast } from 'react-toastify'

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
    ACTIVE: { title: 'ACTIVE', color: 'success' },
    INACTIVE: { title: 'INACTIVE', color: 'error' },
    Open: { title: 'Open', color: 'info' },
    Closed: { title: 'Closed', color: 'success' },
    Pending: { title: 'Pending', color: 'warning' },
    Resolved: { title: 'Resolved', color: 'primary' }
}

const TicketList = () => {
    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])
    const router = useRouter()

    useEffect(() => {
        fetchTickets()
    }, [])

    const fetchTickets = async () => {
        try {
            const res = await allTicketService.getAllTickets()
            console.log(res)
            setData(Array.isArray(res?.data) ? res.data : [])
        } catch (error) {
            console.error('Error fetching tickets:', error?.message || error)
            setData([])
        }
    }

    const handleEdit = id => {
        router.push(`/customer-care-ticket/edit-ticket/${id}`)
    }

    const handleDelete = async id => {
        try {
            const res = await allTicketService.deleteTicket(id)
            toast.success(res.message || 'Ticket deleted successfully')
            fetchTickets()
        } catch (error) {
            toast.error('Failed to delete ticket')
        }
    }

    const columns = useMemo(
        () => [
            columnHelper.accessor('ticketCode', {
                header: 'Ticket Code',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('subject', {
                header: 'Subject',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('requesterName', {
                header: 'Requester Name',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('requesterType', {
                header: 'Requester Type',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('createdAt', {
                header: 'Date Created',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('lastReply', {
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
            columnHelper.accessor('assignTo', {
                header: 'Assign To',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('priority', {
                header: 'Priority',
                cell: info => info.getValue()
            }),
            columnHelper.accessor('status', {
                header: 'Status',
                cell: ({ row }) => {
                    const status = row.original.status
                    const statusData = productStatusObj[status] || {
                        title: status || 'UNKNOWN',
                        color: 'default'
                    }
                    return (
                        <Chip label={statusData.title} variant='tonal' color={statusData.color} size='small' />
                    )
                }
            }),
            columnHelper.display({
                id: 'actions',
                header: 'Actions',
                cell: ({ row }) => (
                    <div className='flex items-center w-full'>
                        <Button size='small' onClick={() => handleEdit(row.original._id)}>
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

                title='All Tickets'
                action={
                    <Box sx={{ display: 'flex', gap: 2, marginTop: 2 }}>
                        <DebouncedInput
                            value={globalFilter ?? ''}
                            onChange={value => setGlobalFilter(String(value))}
                            placeholder='Start typing to search...'
                        />
                        <Button
                            type='button'
                            variant='contained'
                            sx={{ color: 'white' }}
                            size='medium'
                            onClick={() => router.push('/en/apps/custmore-tickets/new-ticket')}
                        >
                            NEW TICKET
                        </Button>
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

export default TicketList
