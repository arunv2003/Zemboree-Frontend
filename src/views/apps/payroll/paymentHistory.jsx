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
    Stack,
} from '@mui/material'

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
    getFilteredRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFacetedMinMaxValues,
    getPaginationRowModel,
    getSortedRowModel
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
import Switch from '@mui/material/Switch';

import GenerateSalaryForm from '@/components/dialogs/payroll/generateSalary/generateSalaryForm'
import generateSalaryServices from '@/services/payroll/generateSalaryService'
import GenerateSalaryEdit from '@/components/dialogs/payroll/generateSalary/generateSalaryEdit'

// fuzzy filter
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

const LockedSalaryTable = () => {
    const [globalFilter, setGlobalFilter] = useState('')
    const [rowSelection, setRowSelection] = useState({})
    const [allData, setAllData] = useState([]) // store unfiltered data
    const [data, setData] = useState([]) // filtered data
    const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
    const [ModalOpen, setModalOpen] = useState(false)
    const [edtiModelOpen, setEditModalOpen] = useState(false)
    const [deleteId, setDeleteId] = useState(null)
    const [salaryData, setSalaryData] = useState()
    const { hasPermission } = useAuth()

    const [month, setMonth] = useState('');


    const statusObj = {
        PAID: { title: 'PAID', color: 'success' },
        UNPAID: { title: 'UNPAID', color: 'warning' },
    }

    // fetch locked salary data
    const getAllGenerateSalary = async () => {
        try {
            const res = await generateSalaryServices.getLockedSalary()
            console.log(res.data, "lockedSalary")
            setAllData(res.data)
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

    const handleToggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'PAID' ? 'UNPAID' : 'PAID';

        try {
            const response = await generateSalaryServices.updatePaymentStatus(id, { paymentStatus: newStatus });
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error(error?.response?.data?.message || 'Failed to update status');
        }

        getAllGenerateSalary();
    };

    // columns
    // columns
    const columns = useMemo(() => {
        const columnHelper = createColumnHelper()
        return [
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
            columnHelper.accessor('department', {
                header: 'Department',
                cell: ({ row }) => (
                    <Typography>
                        {row.original.salarySetup?.department?.name}
                    </Typography>
                ),
            }),
            columnHelper.accessor('netSalary', {
                header: 'Net Salary',
                cell: ({ row }) => (
                    <Typography variant="body2">
                        ₹{Number(row.original.netSalary).toLocaleString('en-IN')}
                    </Typography>
                ),
            }),

            // ✅ FIXED: define currentStatus properly here
            columnHelper.accessor('paymentStatus', {
                header: 'Payment Status',
                cell: ({ row }) => {
                    const currentStatus = row.original.paymentStatus;

                    return (
                        <Chip
                            label={statusObj[currentStatus]?.title || 'UNKNOWN'}
                            variant="tonal"
                            color={statusObj[currentStatus]?.color || 'default'}
                            size="small"
                        />
                    );
                },
            }),

            columnHelper.accessor('actions', {
                header: 'Actions',
                cell: ({ row }) => {
                    const currentStatus = row.original.paymentStatus;

                    // If already PAID, don’t show the button
                    if (currentStatus === 'PAID') return null;

                    return (
                        <div className='flex items-center gap-2'>
                            <Tooltip title="Pay" placement="top-end">
                                <IconButton
                                    onClick={() => handleToggleStatus(row.original._id, currentStatus)}
                                >
                                    <i className='tabler-cash text-green-500 text-2xl cursor-pointer' />
                                </IconButton>
                            </Tooltip>
                        </div>
                    );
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
        getFacetedRowModel: getFacetedRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        getFacetedMinMaxValues: getFacetedMinMaxValues()
    })

    // filter when month changes
    useEffect(() => {
        if (!month) {
            setData(allData);
            return;
        }

        // Normalize user input (remove spaces, lowercase)
        const input = month.trim().toLowerCase();

        // Try to interpret as number or month name
        let monthNumber = parseInt(input, 10);

        if (isNaN(monthNumber)) {
            // Convert text like "oct" or "october" to number (1-12)
            const parsedMonth = dayjs(input, ['MMMM', 'MMM'], true);
            if (parsedMonth.isValid()) {
                monthNumber = parsedMonth.month() + 1; // dayjs months are 0-indexed
            } else {
                // Try manually matching
                const monthMap = {
                    jan: 1, january: 1,
                    feb: 2, february: 2,
                    mar: 3, march: 3,
                    apr: 4, april: 4,
                    may: 5,
                    jun: 6, june: 6,
                    jul: 7, july: 7,
                    aug: 8, august: 8,
                    sep: 9, sept: 9, september: 9,
                    oct: 10, october: 10,
                    nov: 11, november: 11,
                    dec: 12, december: 12
                };
                monthNumber = monthMap[input] || null;
            }
        }

        if (!monthNumber) {
            setData(allData);
            return;
        }

        const filtered = allData.filter(item => String(item.month) === String(monthNumber));
        setData(filtered);
    }, [month, allData]);


    return (
        <Card>
            <Typography variant='h3' className='px-7 py-2'>
                Payment History
            </Typography>

            <div className='grid grid-cols-12 gap-4 p-6 items-center'>
                <div className='col-span-2' />  {/* Left spacer */}

                <div className='col-span-3'>
                    <DebouncedInput
                        value={globalFilter ?? ''}
                        onChange={value => setGlobalFilter(String(value))}
                        fullWidth
                        placeholder='Search '
                        className='max-sm:is-full'
                    />
                </div>

                <div className='col-span-3'>
                    <CustomTextField
                        fullWidth
                        placeholder='Enter month'
                        value={month}
                        onChange={e => setMonth(e.target.value)}
                    />
                </div>


                <div className='col-span-2'>
                    <CustomTextField
                        fullWidth
                        select
                        value={table.getState().pagination.pageSize}
                        onChange={e => table.setPageSize(Number(e.target.value))}

                    >
                        <MenuItem value='10'>10</MenuItem>
                        <MenuItem value='25'>25</MenuItem>
                        <MenuItem value='50'>50</MenuItem>
                    </CustomTextField>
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
