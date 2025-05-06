'use client'

// React Imports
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
import { toast } from 'react-toastify'
import manageBusinessService from '@/services/business/manageBusiness.service'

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

const UpdateListingTable = ({ reviewsData }) => {

  const router = useRouter()
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState('All')
  const [rowSelection, setRowSelection] = useState({})
  const [allData, setAllData] = useState([])
  const [data, setData] = useState(allData)
  const [globalFilter, setGlobalFilter] = useState('')

  const handleSearch = async () => {
    setError("");
    setAllData([]);
    setData([]);
    if (!phone) {
      toast.success("Please Enter Phone")
    }

    try {
      const res = await manageBusinessService.getBusinessByNumber(phone);
      if (res?.data) {
        const businessArray = [res.data];
        setAllData(businessArray);
        setData(businessArray); // <-- this is crucial
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const handleEditListing = id => {
    router.push(`/en/apps/listing/masters/edit-listing/${id}`)
  }

  // Hooks
  const { lang: locale } = useParams()

  const columns = useMemo(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <Checkbox
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: table.getToggleAllRowsSelectedHandler()
            }}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: row.getToggleSelectedHandler()
            }}
          />
        )
      },

      // columnHelper.accessor('product', {
      //   header: 'Product',
      //   cell: ({ row }) => (
      //     <div className='flex items-center gap-4'>
      //       <img src={row.original.productImage} width={38} height={38} className='rounded bg-actionHover' />
      //       <div className='flex flex-col items-start'>
      //         <Typography className='font-medium' color='text.primary'>
      //           {row.original.product}
      //         </Typography>
      //         <Typography variant='body2' className='text-wrap'>
      //           {row.original.companyName}
      //         </Typography>
      //       </div>
      //     </div>
      //   )
      // }),
      columnHelper.accessor('vendorId', {
        header: 'Vendor Id',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            {/* <CustomAvatar src={row.original.avatar} size={34} />  */}
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{row.original.vendorId}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('businessName', {
        header: 'Business Name',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{row.original?.companyInfo?.companyName}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('emailStatus', {
        header: 'Email',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{row.original?.contactInfo?.email}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('phoneNo', {
        header: 'Mobile',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{row.original?.contactInfo?.phoneNo}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('listingHits', {
        header: 'Listing Hits',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{'100'}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('callHits', {
        header: 'Call Hits',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{'100'}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('enqHits', {
        header: 'Enquiry Hits',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{'100'}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('categoryName', {
        header: 'Category Name',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{row.original.companyInfo?.businessCategory?.name} </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('city', {
        header: 'City',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{row.original.locationInfo?.city?.name}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('createDate', {
        header: 'Create Date',
        sortingFn: (rowA, rowB) => {
          const dateA = new Date(rowA.original.date)
          const dateB = new Date(rowB.original.date)

          return dateA.getTime() - dateB.getTime()
        },
        cell: ({ row }) => {
          const date = new Date(row.original.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric'
          })

          return <Typography>{date}</Typography>
        }
      }),
      columnHelper.accessor('lastUpdateBy', {
        header: 'Last Update By',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <div className='flex flex-col items-start'>
              <Typography variant='body2'>{'update by'}</Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('lastUpdateDate', {
        header: 'Last Update Date',
        sortingFn: (rowA, rowB) => {
          const dateA = new Date(rowA.original.date)
          const dateB = new Date(rowB.original.date)

          return dateA.getTime() - dateB.getTime()
        },
        cell: ({ row }) => {
          const date = new Date(row.original.updatedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric'
          })

          return <Typography>{date}</Typography>
        }
      }),
      columnHelper.accessor('lastActive', {
        header: 'Last Active',
        sortingFn: (rowA, rowB) => {
          const dateA = new Date(rowA.original.date)
          const dateB = new Date(rowB.original.date)

          return dateA.getTime() - dateB.getTime()
        },
        cell: ({ row }) => {
          const date = new Date(row.original.date).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric'
          })

          return <Typography>{date}</Typography>
        }
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <Chip
              label={row.original.status}
              variant='tonal'
              color={row.original.status === 'Published' ? 'success' : 'warning'}
              size='small'
            />
          </div>
        )
      }),
      columnHelper.accessor('actions', {
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center'>
            <Button fullWidth variant='contained' color='primary' onClick={() => handleEditListing(row.original._id)}>
              Manage Listing
            </Button>
            {/* <IconButton onClick={() => handleEditBank(row.original)}>
              <i className='tabler-edit text-textSecondary' />
            </IconButton> */}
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
            Add / Update Listing
          </Typography>
          <Grid container spacing={4} sx={{ my: 5 }}>
            <Grid size={{ xs: 12, md: 3 }}>
              <CustomTextField
                select
                fullWidth
                id='select-role'
                value={''}
                //   onChange={e => setRole(e.target.value)}
                slotProps={{
                  select: { displayEmpty: true }
                }}
              >
                <MenuItem value=''>Select Role</MenuItem>
                <MenuItem value='admin'>Admin</MenuItem>
                <MenuItem value='author'>Author</MenuItem>
                <MenuItem value='editor'>Editor</MenuItem>
                <MenuItem value='maintainer'>Maintainer</MenuItem>
                <MenuItem value='subscriber'>Subscriber</MenuItem>
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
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
                <MenuItem value=''>Select Plan</MenuItem>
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
                <MenuItem value=''>Select Status</MenuItem>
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
                <MenuItem value=''>Select Status</MenuItem>
                <MenuItem value='pending'>Pending</MenuItem>
                <MenuItem value='active'>Active</MenuItem>
                <MenuItem value='inactive'>Inactive</MenuItem>
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, md: 1 }} display='flex' alignItems='center'>
              <Button fullWidth variant='contained' color='primary'>
                Check
              </Button>
            </Grid>
          </Grid>
          <Typography align='center' sx={{ my: 5 }}>
            OR
          </Typography>
          <Grid container spacing={2} justifyContent='center'>
            <Grid item size={{ xs: 12, md: 3 }}>
              <CustomTextField fullWidth label='Mobile Number' value={phone} variant='outlined' onChange={(e) => setPhone(e.target.value)} />
            </Grid>
            <Grid size={{ xs: 12, md: 1 }} display='flex' alignItems='center' className='pt-4'>
              <Button fullWidth variant='contained' color='primary' onClick={handleSearch}>
                Check
              </Button>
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
    </>
  )
}

export default UpdateListingTable
