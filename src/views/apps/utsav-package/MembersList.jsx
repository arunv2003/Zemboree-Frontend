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
import TicketStatsCards from './Cards'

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

const MemberList = () => {
    const router = useRouter()
    const { hasPermission } = useAuth()

    useEffect(() => {
        memberList()
    }, [])

    const [globalFilter, setGlobalFilter] = useState('')
    const [data, setData] = useState([])

    // Fetching member list and sorting by createdAt
    const memberList = async () => {
        // const res = await memberService.getMembers()
        // console.log(res.data)
        // const sortedData = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        // setData(sortedData)
    }

    const handleDelete = async id => {
        // try {
        //     const res = await memberService.deleteMember(id)
        //     toast.success(res.message || 'Member deleted successfully')
        //     memberList()
        // } catch (error) {
        //     toast.error('Failed to delete member')
        // }
    }

    const handleAdd = () => {
        router.push(`/en/apps/utsav-package/add-new`)
    }

    const columns = useMemo(
        () => [
            columnHelper.display({
                id: 'userId',
                header: 'USER ID',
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
            columnHelper.accessor('user name', {
                cell: info => info.getValue(),
                header: 'USER NAME'
            }),
            columnHelper.accessor('package name', {
                cell: info => info.getValue(),
                header: 'PACKAGE NAME'
            }),
            columnHelper.accessor('purchase date', {
                header: 'PURCHASE DATE',
                cell: info => {
                    const date = new Date(info.getValue())
                    return date.toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
                }
            }),

            columnHelper.accessor('expire date', {
                header: 'EXPIRE DATE',
                cell: info => {
                    const date = new Date(info.getValue())
                    return date.toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })
                }
            }),
            columnHelper.accessor('current status', {
                header: 'CURRENT STATUS',
                cell: info => {
                    const status = info.getValue()
                    const statusData = productStatusObj[status]

                    return statusData ? (
                        <Chip label={statusData.title} variant='tonal' color={statusData.color} size='small' />
                    ) : (
                        <Chip label='Unknown' variant='outlined' color='default' size='small' />
                    )
                }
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
            <TicketStatsCards />


            <CardHeader
                title='Members List'
                titleTypographyProps={{
                    sx: {
                        fontSize: { xs: '1.1rem', sm: '1.25rem' },
                        fontWeight: 600
                    }
                }}
                sx={{
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'stretch', sm: 'center' },
                    '& .MuiCardHeader-content': {
                        width: { xs: '100%', sm: 'auto' }
                    },
                    '& .MuiCardHeader-action': {
                        alignSelf: 'stretch',
                        mt: { xs: 1, sm: 0 },
                        ml: { xs: 0, sm: 2 },
                        width: { xs: '100%', sm: 'auto' },
                        minWidth: { sm: '300px' }
                    }
                }}
                action={
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            width: '100%',
                            flexDirection: { xs: 'column', sm: 'row' }
                        }}
                    >
                        <Box
                            sx={{
                                width: '100%',
                                maxWidth: { sm: '250px' }
                            }}
                        >
                            <DebouncedInput
                                value={globalFilter ?? ''}
                                onChange={value => setGlobalFilter(String(value))}
                                placeholder='Search all columns'
                                style={{
                                    width: '100%',
                                    fontSize: '14px',
                                    padding: '8px 12px',
                                    minHeight: '40px'
                                }}
                            />
                        </Box>

                        {hasPermission('blog_all_blogs:add') && (
                            <Button
                                type='button'
                                variant='contained'
                                onClick={handleAdd}
                                sx={{
                                    whiteSpace: 'nowrap',
                                    px: { xs: 2, sm: 3 },
                                    py: { xs: 1, sm: 1.5 },
                                    width: { xs: '100%', sm: 'auto' },
                                    minWidth: { sm: '100px' },
                                    fontSize: { xs: '13px', sm: '14px' },
                                    mt: { xs: 0.5, sm: 0 }
                                }}
                            >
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

export default MemberList
