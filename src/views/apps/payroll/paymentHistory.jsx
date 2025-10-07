'use client'

import { useEffect, useMemo, useState } from 'react'
import {
    Card,
    Button,
    MenuItem,
    IconButton,
    Typography,
    Dialog,
    DialogTitle,
    Tooltip,
    Chip,
} from '@mui/material'

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
} from '@tanstack/react-table'

import { rankItem } from '@tanstack/match-sorter-utils'
import classnames from 'classnames'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@components/TablePaginationComponent'
import TablePagination from '@mui/material/TablePagination'
import tableStyles from '@core/styles/table.module.css'

import { useAuth } from '@/contexts/AuthContext'
import dayjs from 'dayjs'
import { toast } from 'react-toastify'

import GenerateSalaryForm from '@/components/dialogs/payroll/generateSalary/generateSalaryForm'
import generateSalaryServices from '@/services/payroll/generateSalaryService'
import GenerateSalaryEdit from '@/components/dialogs/payroll/generateSalary/generateSalaryEdit'

// fuzzy filter
const fuzzyFilter = (row, columnId, value, addMeta) => {
    const itemRank = rankItem(row.getValue(columnId), value)
    addMeta({ itemRank })
    return itemRank.passed
}

// debounce search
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

const LockedSalaryTable = () => {
    const [globalFilter, setGlobalFilter] = useState('')
    const [rowSelection, setRowSelection] = useState({})
    const [data, setData] = useState([])
    const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
    const [ModalOpen, setModalOpen] = useState(false)
    const [edtiModelOpen, setEditModalOpen] = useState(false)
    const [deleteId, setDeleteId] = useState(null)
    const [salaryData, setSalaryData] = useState()
    const { hasPermission } = useAuth()

    const statusObj = {
        LOCKED: { title: 'LOCKED', color: 'success' },
        UNLOCKED: { title: 'UNLOCKED', color: 'warning' },
    }

    // get all earnings
    const getAllGenerateSalary = async () => {
        try {
            const res = await generateSalaryServices.getLockedSalary()
            console.log(res.data, "lockedSalary")
            setData(res.data)
        } catch (error) {
            toast.error('Failed to fetch earnings')
        }
    }

    useEffect(() => {
        getAllGenerateSalary()
    }, [])

    // delete
    const confirmDelete = async () => {
        if (deleteId) {
            try {
                await generateSalaryServices.deleteGenerateSalary(deleteId)
                getAllGenerateSalary()
            } catch (error) {
                toast.error('Delete failed')
            }
            setConfirmDeleteOpen(false)
            setDeleteId(null)
        }
    }

    const handleAdd = () => {
        setSalaryData(null)
        setModalOpen(true)
    }

    // columns
    const columns = useMemo(() => {
        const columnHelper = createColumnHelper()
        return [
            columnHelper.accessor('department', {
                header: 'Department',
                cell: ({ row }) => (
                    <Typography>
                        {row.original.salarySetup?.department?.name}
                    </Typography>

                ),
            }),
            columnHelper.accessor('employee', {
                header: 'Employee Name',
                cell: ({ row }) => (
                    <Typography>{row.original.employee?.name}</Typography>
                ),
            }),
            columnHelper.accessor('employee_id', {
                header: 'Emp Id',
                cell: ({ row }) => (
                    <Typography>{row.original.employee?.employee_id}</Typography>
                ),
            }),
            columnHelper.accessor('basicSalary', {
                header: 'Basic Salary',
                cell: ({ row }) => (
                    <Typography>{row.original.salarySetup?.basicSalary}</Typography>
                ),
            }),
            columnHelper.accessor('totalEarning', {
                header: 'Total Allowance',
                cell: ({ row }) => (
                    <Typography>{row.original.salarySetup?.totalEarnings}</Typography>
                ),
            }),
            columnHelper.accessor('totalDeduction', {
                header: 'Total Deduction',
                cell: ({ row }) => (
                    <Typography>{row.original.salarySetup?.totalDeductions}</Typography>
                ),
            }),
            columnHelper.accessor('status', {
                header: 'Status',
                cell: ({ row }) => (
                    <Chip
                        label={statusObj[row.original.status].title}
                        variant='tonal'
                        color={statusObj[row.original.status].color}
                        size='small'
                    />
                )
            }),
            columnHelper.accessor('actions', {
                header: 'Actions',
                cell: ({ row }) => {
                    const status = row.original.status

                    return (

                        <div>

                        </div>
                    )
                },
            }),

        ]
    }, [hasPermission])

    const table = useReactTable({
        data,
        columns,
        filterFns: { fuzzy: fuzzyFilter },
        state: { rowSelection, globalFilter },
        initialState: { pagination: { pageSize: 10 } },
        enableRowSelection: true,
        globalFilterFn: fuzzyFilter,
        onRowSelectionChange: setRowSelection,
        getCoreRowModel: getCoreRowModel(),
        onGlobalFilterChange: setGlobalFilter,
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    })

    return (
        <Card>
            <Typography variant='h3' className='px-7 py-2'>
                Locked Salary
            </Typography>

            <div className='flex flex-wrap justify-between gap-4 p-6'>
                <DebouncedInput
                    value={globalFilter ?? ''}
                    onChange={value => setGlobalFilter(String(value))}
                    placeholder='Search'
                    className='max-sm:is-full'
                />
                <div className='flex flex-wrap items-center gap-4'>
                    <CustomTextField
                        select
                        value={table.getState().pagination.pageSize}
                        onChange={e => table.setPageSize(Number(e.target.value))}
                        className='is-[70px]'
                    >
                        <MenuItem value='10'>10</MenuItem>
                        <MenuItem value='25'>25</MenuItem>
                        <MenuItem value='50'>50</MenuItem>
                    </CustomTextField>
                    {/* {hasPermission('payroll_earning:add') && (
            <Button
              variant='contained'
              className='text-white'
              onClick={handleAdd}
            >
              Generate Salay
            </Button>
          )} */}
                </div>
            </div>

            <div className='overflow-x-auto'>
                <table className={tableStyles.table}>
                    <thead>
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th key={header.id}>
                                        {header.isPlaceholder ? null : (
                                            <div
                                                className={classnames({
                                                    'flex items-center': header.column.getIsSorted(),
                                                    'cursor-pointer select-none': header.column.getCanSort(),
                                                })}
                                                onClick={header.column.getToggleSortingHandler()}
                                            >
                                                {flexRender(header.column.columnDef.header, header.getContext())}
                                                {header.column.getIsSorted() === 'asc' && (
                                                    <i className='tabler-chevron-up text-xl' />
                                                )}
                                                {header.column.getIsSorted() === 'desc' && (
                                                    <i className='tabler-chevron-down text-xl' />
                                                )}
                                            </div>
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map(row => (
                                <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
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
                                    No data available
                                </td>
                            </tr>
                        )}
                    </tbody>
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

            {/* Add Dialog */}
            <Dialog
                fullWidth
                open={ModalOpen}
                maxWidth='sm'
                scroll='body'
                sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
            >
                <DialogCloseButton onClick={() => setModalOpen(false)} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
                <DialogTitle
                    variant='h4'
                    className='flex gap-2 flex-col text-center sm:pbs-16 sm:pbe-6 sm:pli-16'
                >
                    <GenerateSalaryForm
                        setModalOpen={setModalOpen}
                        getAllGenerateSalary={getAllGenerateSalary}
                    />
                </DialogTitle>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog open={edtiModelOpen} maxWidth="lg" scroll='body' sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}>
                <DialogCloseButton onClick={() => setEditModalOpen(false)} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
                <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-16 sm:pbe-6 sm:pli-16'>
                    <GenerateSalaryEdit
                        getAllGenerateSalary={getAllGenerateSalary}
                        salaryData={salaryData}
                    />
                </DialogTitle>
            </Dialog>



            {/* Confirm Delete */}
            <Dialog open={confirmDeleteOpen} onClose={() => setConfirmDeleteOpen(false)} maxWidth='xs' fullWidth>
                <DialogTitle>Confirm Delete</DialogTitle>
                <div className='px-6 pb-4'>
                    <Typography>Are you sure you want to delete?</Typography>
                    <div className='flex justify-end gap-2 mt-4'>
                        <Button variant='outlined' onClick={() => setConfirmDeleteOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant='contained' color='error' onClick={confirmDelete}>
                            Confirm
                        </Button>
                    </div>
                </div>
            </Dialog>
        </Card>
    )
}

export default LockedSalaryTable
