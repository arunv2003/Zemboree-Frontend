'use client'

import { useEffect, useMemo, useState } from 'react'
import {
    Button,
    TextField,
    Card,
    CardHeader,
    InputAdornment,
    Stack,
    Box,
    Dialog,
    DialogTitle,
    DialogContent,
    Typography,
    IconButton
} from '@mui/material'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import predefinedService from '@/services/custmore-care-ticket/predefinedService'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'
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
import classnames from 'classnames'
import ChevronRight from '@menu/svg/ChevronRight'
import TablePagination from '@mui/material/TablePagination'
import TablePaginationComponent from '@components/TablePaginationComponent'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import EditPreDefine from '@/components/dialogs/preDefineDialogs/EditPreDefine'

const columnHelper = createColumnHelper()

const fuzzyFilter = (row, columnId, value, addMeta) => {
    const itemRank = rankItem(row.getValue(columnId), value)
    addMeta({ itemRank })
    return itemRank.passed
}

const PredefinedReplyPage = () => {
    const router = useRouter()
    const { hasPermission } = useAuth()
    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])
    const [openPreDefine, setOpenPreDefine] = useState(false)
    const [selectedReply, setSelectedReply] = useState(null)

    const fetchReplies = async () => {
        try {
            const res = await predefinedService.getReplies()
            const normalized = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : []
            const sorted = normalized.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            setData(sorted)
        } catch (error) {
            toast.error('Failed to fetch replies')
        }
    }

    useEffect(() => {
        fetchReplies()
    }, [])

    const handleDelete = async id => {
        try {
            const res = await predefinedService.deleteReply(id)
            toast.success(res.message || 'Deleted successfully')
            fetchReplies()
        } catch (error) {
            toast.error('Delete failed')
        }
    }

    const handleEdit = reply => {
        setSelectedReply(reply) // ✅ FIXED: Separate selected reply
        setOpenPreDefine(true)
    }

    const handleAdd = () => {
        router.push('/en/apps/custmore-tickets/pre-definend')
    }

   const columns = useMemo(
  () => [
    // Left-aligned column
    columnHelper.accessor('name', {
      header: () => (
        <Typography sx={{ textAlign: 'left' }} >
          PREDIFINED REPLY NAME
        </Typography>
      ),
      cell: info => (
        <Typography sx={{ textAlign: 'left' }}>
          {info.getValue()}
        </Typography>
      ),
    }),

    // Right-aligned actions column
    columnHelper.display({
      id: 'actions',
      header: () => (
        <Typography sx={{ textAlign: 'right', width: '100%' }}>
          ACTIONS
        </Typography>
      ),
      cell: ({ row }) => (
        <div className='flex justify-end gap-2'>
          {hasPermission('support_system_master:edit') && (
            <IconButton size='medium' color='primary' onClick={() => handleEdit(row.original)}>
              <i className='tabler-edit' />
            </IconButton>
          )}
          {hasPermission('support_system_master:delete') && (
            <IconButton size='medium' color='error' onClick={() => handleDelete(row.original._id)}>
              <i className='tabler-trash' />
            </IconButton>
          )}
        </div>
      ),
    }),
  ],
  [hasPermission]
)


    const table = useReactTable({
        data,
        columns,
        state: { globalFilter },
        onGlobalFilterChange: setGlobalFilter,
        globalFilterFn: fuzzyFilter,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel()
    })

    return (
        <div>
            {/* Header */}
            <Box
                sx={{
                    borderBottom: '1px solid #e0e0e0',
                    pb: 2,
                    mt: 3,
                    px: 2
                }}
            >
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    alignItems='center'
                    justifyContent='space-between'
                    flexWrap='wrap'
                >
                    <CardHeader className='p-0' title='Predefined Reply' />
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2} // spacing between children
                        alignItems='center'
                        justifyContent='flex-end'
                        width={{ xs: '100%', sm: 'auto' }}
                    >
                        <TextField
                            size='small'
                            placeholder='Search'
                            value={globalFilter}
                            onChange={e => setGlobalFilter(e.target.value)}
                            sx={{ minWidth: 200 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position='start'>
                                        <Search />
                                    </InputAdornment>
                                )
                            }}
                        />
                        {hasPermission('support_system_master:add') && <Button onClick={handleAdd} variant='contained' size='medium'>
                            NEW PREDEFINED REPLY
                        </Button>}
                    </Stack>

                </Stack>
            </Box>

            {/* Table */}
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
                                                {header.column.getIsSorted() && (
                                                    <>
                                                        {header.column.getIsSorted() === 'asc' && (
                                                            <ChevronRight fontSize='1.25rem' className='-rotate-90' />
                                                        )}
                                                        {header.column.getIsSorted() === 'desc' && (
                                                            <ChevronRight fontSize='1.25rem' className='rotate-90' />
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map(row => (
                                <tr key={row.id}>
                                    {row.getVisibleCells().map(cell => (
                                        <td key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className='text-center'>
                                    No replies found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <TablePagination
                component={() => <TablePaginationComponent table={table} />}
                count={table.getFilteredRowModel().rows.length}
                rowsPerPage={table.getState().pagination.pageSize}
                page={table.getState().pagination.pageIndex}
                onPageChange={(_, page) => table.setPageIndex(page)}
            />

            {/* Edit Modal */}
            <Dialog
                open={openPreDefine}
                maxWidth='lg'
                fullWidth
                scroll='body'
                sx={{
                    '& .MuiDialog-paper': {
                        overflow: 'visible'
                    }
                }}
            >
                {/* ... your header and close button ... */}
                <DialogContent sx={{ px: 4 }}>
                    {selectedReply && (
                        <EditPreDefine
                            data={selectedReply}
                            setOpenPreDefine={setOpenPreDefine}
                            fetchReplies={fetchReplies}
                        />
                    )}
                </DialogContent>
            </Dialog>

        </div>
    )
}

export default PredefinedReplyPage
