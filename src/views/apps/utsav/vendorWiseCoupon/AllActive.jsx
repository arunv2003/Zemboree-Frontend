'use client'
import React, { useEffect, useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Chip, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../master/pagination'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import Link from '@/components/Link'
import CouponRoute from '@/services/utsav/managecoupon/manage'
import { toast } from 'react-toastify'

function AllActive({ statusStyles }) {
    const [coupondata, setcoupondata] = useState([]);
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('couponId');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('couponId');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // fetch coupon
    const getcoupon = async () => {
        const response = await CouponRoute.getActiveCoupon();
        setcoupondata(response.data);
    }

    useEffect(() => {
        getcoupon()
    }, []);

    const deleteid = async id => {
        let response = await CouponRoute.deleteData(id)
        getcoupon()
        toast.error('Coupon Deleted')
    }

    const getShortDay = () => {
        const dayMap = ["sun", "mon", "tues", "wed", "thurs", "fri", "sat"];
        return dayMap[new Date().getDay()];
    };

    // format date
    // format date
    const expiryDateFun = (ExpiryDate) => {
        const date = new Date(ExpiryDate);
        return date.toLocaleDateString('en-GB');
    }

    // Sorting functions
    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const stableSort = (array, comparator) => {
        const stabilizedThis = array.map((el, index) => [el, index]);
        stabilizedThis.sort((a, b) => {
            const order = comparator(a[0], b[0]);
            if (order !== 0) return order;
            return a[1] - b[1];
        });
        return stabilizedThis.map((el) => el[0]);
    };

    const getComparator = (order, orderBy) => {
        return order === 'desc'
            ? (a, b) => descendingComparator(a, b, orderBy)
            : (a, b) => -descendingComparator(a, b, orderBy);
    };

    const descendingComparator = (a, b, orderBy) => {
        if (b[orderBy] < a[orderBy]) {
            return -1;
        }
        if (b[orderBy] > a[orderBy]) {
            return 1;
        }
        return 0;
    };

    // Apply sorting and pagination
    const sortedData = stableSort(coupondata, getComparator(order, orderBy));
    const paginatedData = sortedData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
        return date.toLocaleDateString('en-GB');
    }

    // Sorting functions
    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const stableSort = (array, comparator) => {
        const stabilizedThis = array.map((el, index) => [el, index]);
        stabilizedThis.sort((a, b) => {
            const order = comparator(a[0], b[0]);
            if (order !== 0) return order;
            return a[1] - b[1];
        });
        return stabilizedThis.map((el) => el[0]);
    };

    const getComparator = (order, orderBy) => {
        return order === 'desc'
            ? (a, b) => descendingComparator(a, b, orderBy)
            : (a, b) => -descendingComparator(a, b, orderBy);
    };

    const descendingComparator = (a, b, orderBy) => {
        if (b[orderBy] < a[orderBy]) {
            return -1;
        }
        if (b[orderBy] > a[orderBy]) {
            return 1;
        }
        return 0;
    };

    // Apply sorting and pagination
    const sortedData = stableSort(coupondata, getComparator(order, orderBy));
    const paginatedData = sortedData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className='shadow p-4'>
            <TableContainer>
                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'couponId'}
                                    direction={orderBy === 'couponId' ? order : 'asc'}
                                    onClick={() => handleRequestSort('couponId')}
                                >
                                    Coupon ID
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'title'}
                                    direction={orderBy === 'title' ? order : 'asc'}
                                    onClick={() => handleRequestSort('title')}
                                >
                                    Title
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'BusinessName'}
                                    direction={orderBy === 'BusinessName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('BusinessName')}
                                >
                                    Business Name
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'category'}
                                    direction={orderBy === 'category' ? order : 'asc'}
                                    onClick={() => handleRequestSort('category')}
                                >
                                    Category
                                </TableSortLabel>
                            </TableCell>
        <div className='shadow p-4'>
            <TableContainer>
                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'couponId'}
                                    direction={orderBy === 'couponId' ? order : 'asc'}
                                    onClick={() => handleRequestSort('couponId')}
                                >
                                    Coupon ID
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'title'}
                                    direction={orderBy === 'title' ? order : 'asc'}
                                    onClick={() => handleRequestSort('title')}
                                >
                                    Title
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'BusinessName'}
                                    direction={orderBy === 'BusinessName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('BusinessName')}
                                >
                                    Business Name
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'category'}
                                    direction={orderBy === 'category' ? order : 'asc'}
                                    onClick={() => handleRequestSort('category')}
                                >
                                    Category
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'createdAt'}
                                    direction={orderBy === 'createdAt' ? order : 'asc'}
                                    onClick={() => handleRequestSort('createdAt')}
                                >
                                    Created Date
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'createdAt'}
                                    direction={orderBy === 'createdAt' ? order : 'asc'}
                                    onClick={() => handleRequestSort('createdAt')}
                                >
                                    Created Date
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'expiryDate'}
                                    direction={orderBy === 'expiryDate' ? order : 'asc'}
                                    onClick={() => handleRequestSort('expiryDate')}
                                >
                                    Expiry Date
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'expiryDate'}
                                    direction={orderBy === 'expiryDate' ? order : 'asc'}
                                    onClick={() => handleRequestSort('expiryDate')}
                                >
                                    Expiry Date
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'status'}
                                    direction={orderBy === 'status' ? order : 'asc'}
                                    onClick={() => handleRequestSort('status')}
                                >
                                    Status
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'status'}
                                    direction={orderBy === 'status' ? order : 'asc'}
                                    onClick={() => handleRequestSort('status')}
                                >
                                    Status
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((item, index) => (
                            <TableRow key={index} className='border-b'>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{item?.couponId}</div>
                                </TableCell>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{item?.title}</div>
                                </TableCell>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{item?.BusinessName}</div>
                                </TableCell>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{item.category?.categoryname}</div>
                                </TableCell>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{expiryDateFun(item?.createdAt)}</div>
                                </TableCell>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{expiryDateFun(item.expiryDate)}</div>
                                </TableCell>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <Chip label={item.status} color={statusStyles[item?.status]} variant='tonal' />
                                </TableCell>
                                <TableCell className='px-4 py-2 flex items-center gap-3'>
                                    <Link href={`/apps/utsav/managecoupon/showcoupon/${item._id}`} passHref>
                                        <Eye className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                                    </Link>
                                    <Link href={`/apps/utsav/approval/edit/${item._id}`} passHref>
                                        <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                                    </Link>
                                    <Trash2
                                        className='text-red-500 size-5 cursor-pointer mb-2 hover:scale-110 transition'
                                        onClick={() => deleteid(item._id)}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <div className='flex justify-between items-center m-4'>
                <div className='text-sm text-gray-600'>
                    Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, coupondata.length)} of {coupondata.length} entries
                </div>
                <PaginationRounded
                    count={Math.ceil(coupondata.length / itemsPerPage)}
                    page={currentPage}
                    onChange={(event, value) => setCurrentPage(value)}
                />
            </div>
        </div>
            <div className='flex justify-between items-center m-4'>
                <div className='text-sm text-gray-600'>
                    Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, coupondata.length)} of {coupondata.length} entries
                </div>
                <PaginationRounded
                    count={Math.ceil(coupondata.length / itemsPerPage)}
                    page={currentPage}
                    onChange={(event, value) => setCurrentPage(value)}
                />
            </div>
        </div>
    )
}

export default AllActive
