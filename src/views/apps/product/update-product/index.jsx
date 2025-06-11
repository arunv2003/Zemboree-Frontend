'use client'

// React Imports
import { toast } from 'react-toastify'
import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import MenuItem from '@mui/material/MenuItem'
import Rating from '@mui/material/Rating'
import TablePagination from '@mui/material/TablePagination'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid2'

// Third-party Imports
import classnames from 'classnames'
import { rankItem } from '@tanstack/match-sorter-utils'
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

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@components/TablePaginationComponent'

// Style Imports
import tableStyles from '@core/styles/table.module.css'
import { Box, CardContent, IconButton, TextField } from '@mui/material'

import manageBusinessService from '@/services/business/manageBusiness.service'
import productService from '@/services/product/product'
import AddProductInfo from '@/components/dialogs/add-product'
import { useAuth } from '@/contexts/AuthContext'

const fuzzyFilter = (row, columnId, value, addMeta) => {
    // Rank the item
    const itemRank = rankItem(row.getValue(columnId), value)

    // Store the itemRank info
    addMeta({
        itemRank
    })

    // Return if the item should be filtered in/out
    return itemRank.passed
}

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
    // States
    const [value, setValue] = useState(initialValue)

    useEffect(() => {
        setValue(initialValue)
    }, [initialValue])

    useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(value)
        }, debounce)

        return () => clearTimeout(timeout)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value])

    return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

// Column Definitions
const columnHelper = createColumnHelper()

const UpdateListingTable = () => {

    const router = useRouter()
    const [name, setName] = useState("");
    const [business, setBusiness] = useState(null);
    const [error, setError] = useState("");
    const [status, setStatus] = useState('All')
    const [rowSelection, setRowSelection] = useState({})
    const [allData, setAllData] = useState([])
    const [data, setData] = useState(allData)
    const [globalFilter, setGlobalFilter] = useState('')
    const [open, setOpen] = useState(false)
    const [editData, setEditData] = useState(null)
    const { hasPermission } = useAuth()

    // const handleSearch = async () => {

    //     setError("");
    //     setAllData([]);
    //     setData([]);

    //     if (!name?.trim()) {
    //         toast.error("Please enter a name");
    //         return;
    //     }

    //     try {
    //         const res = await productService.getProductByName(name);

    //         if (res.success === true && res.data) {
    //             const businessArray = Array.isArray(res.data) ? res.data : [res.data];
    //             setAllData(businessArray);
    //             setData(businessArray);
    //         } else {
    //             toast.error(res.message || "No product found");
    //         }
    //     } catch (error) {
    //         const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
    //         toast.error(errorMessage);
    //     }
    // };

    useEffect(() => {
        const fetchData = async () => {
            if (!name?.trim()) {
                setAllData([]);
                setData([]);
                return;
            }

            try {
                const res = await productService.getProductByName(name);

                if (res.success === true && res.data.length > 0) {
                    setAllData(res.data);
                    setData(res.data);
                }

            } catch (error) {
                const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
                // toast.error(errorMessage);
            }
        };

        fetchData();
    }, [name]);

    const handleEditProduct = data => {
        setEditData(data)
        setOpen(true)
    }

    const handleGetProduct = async () => {
        const res = await productService.getAllProduct()
        setData(res?.data)
    }

    // Hooks
    const { lang: locale } = useParams()

    const columns = useMemo(
        () => [

            columnHelper.accessor('vendorId', {
                header: 'Business Id',
                cell: ({ row }) => (
                    <div className='flex items-center gap-4'>
                        <div className='flex flex-col items-start'>
                            <Typography variant='body2'>{row?.original?.businessId?.vendorId || ' '}</Typography>
                        </div>
                    </div>
                )
            }),

            columnHelper.accessor('name', {
                header: 'Product Name',
                cell: ({ row }) => (
                    <div className='flex items-center gap-4'>
                        <div className='flex flex-col items-start'>
                            <Typography variant='body2'>{row?.original?.name}</Typography>
                        </div>
                    </div>
                )
            }),
            columnHelper.accessor('actualPrice', {
                header: 'Actual Price',
                cell: ({ row }) => (
                    <div className='flex items-center gap-4'>
                        <div className='flex flex-col items-start'>
                            <Typography variant='body2'>{row?.original?.actualPrice}</Typography>
                        </div>
                    </div>
                )
            }),
            columnHelper.accessor('offerPrice', {
                header: 'Offer Price',
                cell: ({ row }) => (
                    <div className='flex items-center gap-4'>
                        <div className='flex flex-col items-start'>
                            <Typography variant='body2'>{row?.original?.offerPrice}</Typography>
                        </div>
                    </div>
                )
            }),
            columnHelper.accessor('image', {
                header: 'Product Image',
                cell: ({ row }) => (
                    <div className='flex items-center gap-4'>
                        <div className='flex flex-col items-start'>
                            <Typography variant='body2'>{'100'}</Typography>
                        </div>
                    </div>
                )
            }),
            columnHelper.accessor('actions', {
                header: 'Actions',
                cell: ({ row }) => (
                    <div className='flex items-center'>
                        {hasPermission("product_update_product:add") &&
                            <Button sm variant='contained' color='primary' onClick={() => handleEditProduct(row.original)}>
                                Manage Product
                            </Button>}
                    </div>
                ),
                enableSorting: false
            })
        ],
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [data]
    )

    const table = useReactTable({
        data: data,
        columns,
        filterFns: {
            fuzzy: fuzzyFilter
        },
        state: {
            rowSelection,
            globalFilter
        },
        initialState: {
            pagination: {
                pageSize: 10
            }
        },
        enableRowSelection: true, //enable row selection for all rows
        // enableRowSelection: row => row.original.age > 18, // or enable row selection conditionally per row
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

    // useEffect(() => {
    //   const filteredData = allData?.filter(review => {
    //     if (status !== 'All' && review.status !== status) return false
    //     return true
    //   })

    //   setData(filteredData)
    // }, [status, allData, setData])

    return (
        <>
            <Card>
                <CardContent>
                    <Typography variant='h4' gutterBottom align='center' className='py-4'>
                        Manage Product
                    </Typography>
                    {/* <Grid container spacing={4} sx={{ my: 5 }}>
                        <Grid size={{ xs: 12, md: 1 }}></Grid>
                        <Grid size={{ xs: 12, md: 2 }}>
                            <CustomTextField
                                select
                                fullWidth
                                id='select-role'
                                value={''}
                                onChange={e => setRole(e.target.value)}
                                slotProps={{
                                    select: { displayEmpty: true }
                                }}
                            >
                                <MenuItem value=''>Select Country</MenuItem>
                                <MenuItem value='admin'>Admin</MenuItem>
                                <MenuItem value='author'>Author</MenuItem>
                            </CustomTextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 2 }}>
                            <CustomTextField
                                select
                                fullWidth
                                id='select-plan'
                                value={''}
                                //   onChange={e => setPlan(e.target.value)}
                                slotProps={{
                                    select: { displayEmpty: true }
                                }}
                            >
                                <MenuItem value=''>Select State</MenuItem>
                                <MenuItem value='basic'>Basic</MenuItem>
                                <MenuItem value='company'>Company</MenuItem>
                                <MenuItem value='enterprise'>Enterprise</MenuItem>
                                <MenuItem value='team'>Team</MenuItem>
                            </CustomTextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 2 }}>
                            <CustomTextField
                                select
                                fullWidth
                                id='select-status'
                                value={''}
                                //   onChange={e => setStatus(e.target.value)}
                                slotProps={{
                                    select: { displayEmpty: true }
                                }}
                            >
                                <MenuItem value=''>Select City</MenuItem>
                                <MenuItem value='pending'>Pending</MenuItem>
                                <MenuItem value='active'>Active</MenuItem>
                                <MenuItem value='inactive'>Inactive</MenuItem>
                            </CustomTextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 2 }}>
                            <CustomTextField
                                select
                                fullWidth
                                id='select-status'
                                value={''}
                                //   onChange={e => setStatus(e.target.value)}
                                slotProps={{
                                    select: { displayEmpty: true }
                                }}
                            >
                                <MenuItem value=''>Select Area</MenuItem>
                                <MenuItem value='pending'>Pending</MenuItem>
                                <MenuItem value='active'>Active</MenuItem>
                                <MenuItem value='inactive'>Inactive</MenuItem>
                            </CustomTextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 2 }} display='flex' alignItems='center'>
                            <Button fullWidth variant='contained' color='primary'>
                                Search Product
                            </Button>
                        </Grid>
                    </Grid>
                    <Typography align='center' sx={{ my: 5 }}>
                        OR
                    </Typography> */}
                    <Grid container spacing={2} justifyContent='center'>
                        <Grid item xs={12} md={4}>
                            <DebouncedInput
                                // label="Search Product"
                                variant="outlined"
                                placeholder="Search Product ..."
                                fullWidth
                                value={name}
                                onChange={value => setName(value)}
                                debounce={500}
                            />
                        </Grid>
                    </Grid>

                </CardContent>

                <div className='overflow-x-auto py-5'>
                    <table className={tableStyles.table}>
                        <thead>
                            {table.getHeaderGroups().map(headerGroup => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map(header => (
                                        <th key={header.id}>
                                            {header.isPlaceholder ? null : (
                                                <>
                                                    <div
                                                        className={classnames({
                                                            'flex items-center': header.column.getIsSorted(),
                                                            'cursor-pointer select-none': header.column.getCanSort()
                                                        })}
                                                        onClick={header.column.getToggleSortingHandler()}
                                                    >
                                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                                        {{
                                                            asc: <i className='tabler-chevron-up text-xl' />,
                                                            desc: <i className='tabler-chevron-down text-xl' />
                                                        }[header.column.getIsSorted()] ?? null}
                                                    </div>
                                                </>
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
                                {table
                                    .getRowModel()
                                    .rows.slice(0, table.getState().pagination.pageSize)
                                    .map(row => {
                                        return (
                                            <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                                                {row.getVisibleCells().map(cell => (
                                                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                                                ))}
                                            </tr>
                                        )
                                    })}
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
            <AddProductInfo open={open} setOpen={setOpen} data={editData} onSuccess={handleGetProduct} />
        </>
    )
}

export default UpdateListingTable
