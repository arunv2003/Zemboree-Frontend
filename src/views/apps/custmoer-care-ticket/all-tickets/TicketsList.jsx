'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'
import { Box, Button, Dialog, DialogContent, DialogTitle, Pagination } from '@mui/material'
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

// Services & Utils
import allTicketService from '@/services/custmore-care-ticket/allTicketService'
import { toast } from 'react-toastify'
import NewTicketEdit from '@/components/dialogs/new-ticket/NewTicketEdit'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useAuth } from '@/contexts/AuthContext'
import { Grid } from '@mui/system'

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

const TicketList = ({ onTicketChange }) => {
    const [search, setSearch] = useState('')
    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])
    const [newTicketEdit, setNewTicketEdit] = useState(false)
    const [selectedTicket, setSelectedTicket] = useState(null)
    const [page, setPage] = useState(1)
    const [entries, setEntries] = useState(10)
    const router = useRouter()

    const { hasPermission } = useAuth()

    useEffect(() => {
        fetchTickets()
    }, [])

    const fetchTickets = async () => {
        try {
            const res = await allTicketService.getAllTickets()
            onTicketChange()
            setData(Array.isArray(res?.data) ? res.data : [])
        } catch (error) {
            console.error('Error fetching tickets:', error)
            toast.error('Failed to fetch tickets')
            setData([])
        }
    }

    const handleEdit = ticket => {
        setSelectedTicket(ticket)
        setNewTicketEdit(true)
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

    const handlePageChange = (event, value) => {
        setPage(value)
    }

    const columns = useMemo(
        () => [
            columnHelper.accessor('ticketCode', { header: 'Ticket Code', cell: info => info.getValue() }),
            columnHelper.accessor('subject', { header: 'Subject', cell: info => info.getValue() }),
            columnHelper.accessor('customRequester', { header: 'Requester Name', cell: info => info.getValue() }),
            columnHelper.accessor('requesterType', { header: 'Requester Type', cell: info => info.getValue() }),
            columnHelper.accessor('createdAt', {
                header: 'Date Created',
                cell: info =>
                    new Date(info.getValue()).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
            }),
            columnHelper.accessor('lastReply', {
                header: 'Last Reply',
                cell: info =>
                    new Date(info.getValue()).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
            }),
            columnHelper.accessor('assignTo', { header: 'Assign To', cell: info => info.getValue() }),
            columnHelper.accessor('priority', { header: 'Priority', cell: info => info.getValue() }),
            columnHelper.accessor('status', {
                header: 'Status',
                cell: ({ row }) => {
                    const status = row.original.status
                    const statusData = productStatusObj[status] || { title: status || 'UNKNOWN', color: 'default' }
                    return <Chip label={statusData.title} variant='tonal' color={statusData.color} size='small' />
                }
            }),
            columnHelper.display({
                id: 'actions',
                header: 'Actions',
                cell: ({ row }) => (
                    <div className='flex items-center gap-1'>
                        {hasPermission('support_system_all_tickets:edit') && (
                            <Button size='small' onClick={() => handleEdit(row.original)}>
                                <i className='tabler-edit' />
                            </Button>
                        )}
                        {hasPermission('support_system_all_tickets:delete') && (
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

    const filteredReplies = useMemo(() => {
        return (
            search.trim() ? data.filter(reply => (reply.name || '').toLowerCase().includes(search.toLowerCase())) : data
        ).sort((a, b) => {
            const dateA = new Date(a.createdAt)
            const dateB = new Date(b.createdAt)
            return (isNaN(dateB.getTime()) ? 0 : dateB.getTime()) - (isNaN(dateA.getTime()) ? 0 : dateA.getTime())
        })
    }, [search, data])

    const paginatedReplies = useMemo(() => {
        return filteredReplies.slice((page - 1) * entries, page * entries)
    }, [filteredReplies, page, entries])

    const pageCount = Math.ceil(filteredReplies.length / entries) || 1

    const table = useReactTable({
        data: paginatedReplies,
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
        <>
            <Card className='w-full'>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' },
                        justifyContent: 'space-between',
                        gap: 2,
                        width: '100%',
                        px: 2,
                        py: 10,
                    }}
                >
                    {/* Title on top (xs) or left side (md+) */}
                    <Box
                        sx={{
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            textAlign: { xs: 'center', md: 'left' },
                            width: { xs: '100%', md: 'fit' },
                        }}
                    >
                        All Tickets
                    </Box>

                    {/* Action buttons/input */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: { xs: 'stretch', sm: 'center' },
                            justifyContent: { xs: 'center', sm: 'flex-end' },
                            width: '100%',
                            gap: 2,
                        }}
                    >
                        <DebouncedInput
                            value={search}
                            onChange={value => setSearch(String(value))}
                            placeholder="Start typing to search..."
                        // style={{ flex: 1, minWidth: 100 }}
                        />
                        <Button
                            variant="contained"
                            sx={{ color: 'white', whiteSpace: 'nowrap' }}
                            onClick={() => router.push('/en/apps/custmore-tickets/new-ticket')}
                        >
                            NEW TICKET
                        </Button>
                    </Box>
                </Box>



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
                            {table.getRowModel().rows.length === 0 ? (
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

                <Box display='flex' justifyContent='end' mt={4}>
                    <Pagination count={pageCount} page={page} onChange={handlePageChange} color='primary' />
                </Box>
            </Card>

            <Dialog
                fullWidth
                open={newTicketEdit}
                maxWidth='lg'
                scroll='body'
                sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
            >
                <DialogCloseButton onClick={() => setNewTicketEdit(false)} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
                <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbe-6 sm:pli-16'>
                    <NewTicketEdit selectedTicket={selectedTicket} setNewTicketEdit={setNewTicketEdit} onSuccess={fetchTickets} />
                </DialogTitle>
            </Dialog>
        </>
    )
}

export default TicketList
