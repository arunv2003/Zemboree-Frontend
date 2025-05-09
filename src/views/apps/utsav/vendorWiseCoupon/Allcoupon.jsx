'use client'
import React, { useEffect, useState } from 'react'

// MUI Imports
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import Typography from '@mui/material/Typography'
import { useParams } from 'next/navigation'
import VendorWiseCouponRoute from '@/services/utsav/managecoupon/vendor.services'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Chip, Button } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../master/pagination'
import Link from '@/components/Link'
import { Pencil } from 'lucide-react'


const statusStyles = {
    Active: 'success',
    InActive: 'error'
}


function Allcoupon() {

    const [Activecoupondata, setActivecoupondata] = useState([]);
    const [Pendingcoupondata, setPendingcoupondata] = useState([]);
    const [Expiredcoupondata, setExpiredcoupondata] = useState([]);
    const [Rejectedcoupondata, setRejectedcoupondata] = useState([]);


    const [value, setValue] = useState('1')

    const handleChange = (event, newValue) => {
        setValue(newValue)
    }


    // pagination

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // Change as needed

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = Activecoupondata.slice(indexOfFirstItem, indexOfLastItem);


    // pending pagination
    const [currentPage1, setCurrentPage1] = useState(1);
    const itemsPerPage1 = 10; // Change as needed
    const indexOfLastItem1 = currentPage1 * itemsPerPage1;
    const indexOfFirstItem1 = indexOfLastItem1 - itemsPerPage1;
    const PendingItems = Pendingcoupondata.slice(indexOfFirstItem1, indexOfLastItem1);
    // expiry


    const [currentPage2, setCurrentPage2] = useState(1);
    const itemsPerPage2 = 10; // Change as needed
    const indexOfLastItem2 = currentPage2 * itemsPerPage2;
    const indexOfFirstItem2 = indexOfLastItem2 - itemsPerPage2;
    const ExpiredItems = Expiredcoupondata.slice(indexOfFirstItem2, indexOfLastItem2);

    //Rejected


    const [currentPage3, setCurrentPage3] = useState(1);
    const itemsPerPage3 = 10; // Change as needed
    const indexOfLastItem3 = currentPage3 * itemsPerPage3;
    const indexOfFirstItem3 = indexOfLastItem3 - itemsPerPage3;

    const RejectedItems = Rejectedcoupondata.slice(indexOfFirstItem3, indexOfLastItem3);


    const BusinessId = useParams();
    // console.log(BusinessId.id, "hey")

    // fetch Active Coupons
    const getActive = async () => {
        const ActiveCoupons = await VendorWiseCouponRoute.getActiveCoupons(BusinessId.id)
        console.log(ActiveCoupons);
        setActivecoupondata(ActiveCoupons.data);
    }

    useEffect(() => {
        getActive()
    }, [])


    // fetch Pending Coupons
    const getPending = async () => {
        const pendingcoupon = await VendorWiseCouponRoute.getPendingCoupons(BusinessId.id)
        setPendingcoupondata(pendingcoupon.data);
    }
    useEffect(() => {
        getPending()
    }, []);

    // fetch Expiry Coupons
    const getExpireCoupon = async () => {
        const expired = await VendorWiseCouponRoute.getExpiredCoupons(BusinessId.id);
        setExpiredcoupondata(expired.data);
    }
    useEffect(() => {
        getExpireCoupon()
    }, []);


    // fetch rejected Coupons
    const getRejectCoupon = async () => {
        const rejected = await VendorWiseCouponRoute.getRejectedCoupons(BusinessId.id);
        setRejectedcoupondata(rejected.data);
    }

    useEffect(() => {
        getRejectCoupon()
    }, []);



    return (
        <>

            <div>
                <h2 className='text-center'>Vendor Wise All Coupons</h2>
                <div className='flex flex-col m-3'>

                </div>

            </div>




            <TabContext value={value}>
                <TabList onChange={handleChange} aria-label='nav tabs example'>
                    <Tab value='1' component='a' label='Active' href='/drafts' onClick={e => e.preventDefault()} />
                    <Tab value='2' component='a' label='Pending' href='/trash' onClick={e => e.preventDefault()} />
                    <Tab value='3' component='a' label='Expired' href='/spam' onClick={e => e.preventDefault()} />
                    <Tab value='4' component='a' label='Rejected' href='/spam' onClick={e => e.preventDefault()} />
                </TabList>
                <TabPanel value='1'>
                    <Typography>

                        <TableContainer>
                            <Table className={tableStyles.table}>
                                <TableHead>
                                    <TableRow>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Title
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Category
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Coupon Id
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>Total Coupons</TableCell>
                                        <TableCell className='p-2'>Total Redeem</TableCell>
                                        <TableCell className='p-2'>Status</TableCell>
                                        <TableCell className='p-2 '>Redeem</TableCell>
                                        <TableCell className='p-2'>History</TableCell>
                                        <TableCell className='p-2'>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>

                                    {currentItems.map((item, index) =>
                                        <TableRow key={index} className='border-b'>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.title}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.category}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.couponId}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.totaluserAvail}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.usedCoupon}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <Chip label={item.status} color={statusStyles[item.status]} variant='tonal' />
                                            </TableCell>
                                            <TableCell>
                                                <Link href={`/apps/utsav/managecoupon/redeemhistory/${item._id}`} passHref>
                                                    {/* <Button variant='contained'>Redeem</Button> */}
                                                    Redeem
                                                </Link>
                                            </TableCell>
                                            <TableCell>

                                                <Link href={`/apps/utsav/managecoupon/couponhistory/${item._id}`} passHref>
                                                    {/* <Button variant='contained' >History</Button> */}
                                                    History
                                                </Link>
                                            </TableCell>

                                            <TableCell>
                                                <Link href={`/apps/utsav/managecoupon/edit/${item._id}`} passHref>
                                                    <Pencil className='text-blue-500 size-5 cursor-pointer hover:scale-110 transition' />
                                                </Link>


                                            </TableCell>

                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>

                            <div className='flex justify-end m-3'>
                                <PaginationRounded
                                    count={Math.ceil(Activecoupondata.length / itemsPerPage)}
                                    page={currentPage}
                                    onChange={(event, value) => setCurrentPage(value)}
                                />
                            </div>
                        </TableContainer>




                    </Typography>
                </TabPanel>




                <TabPanel value='2'>
                    <Typography>

                        <TableContainer>
                            <Table className={tableStyles.table}>
                                <TableHead>
                                    <TableRow>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Title
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Category
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Coupon Id
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>Total Coupons</TableCell>
                                        <TableCell className='p-2'>Total Redeem</TableCell>
                                        <TableCell className='p-2'>Status</TableCell>
                                        <TableCell className='p-2'>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>

                                    {PendingItems.map((item, index) =>
                                        <TableRow key={index} className='border-b'>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.title}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.category}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.couponId}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.totaluserAvail}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.usedCoupon}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <Chip label={item.status} color={statusStyles[item.status]} variant='tonal' />
                                            </TableCell>

                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>

                            <div className='flex justify-end m-3'>
                                <PaginationRounded
                                    count={Math.ceil(Pendingcoupondata.length / itemsPerPage1)}
                                    page={currentPage1}
                                    onChange={(event, value) => setCurrentPage1(value)}
                                />
                            </div>
                        </TableContainer>




                    </Typography>
                </TabPanel>
                <TabPanel value='3'>
                    <Typography>
                        <TableContainer>
                            <Table className={tableStyles.table}>
                                <TableHead>
                                    <TableRow>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Title
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Category
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Coupon Id
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>Total Coupons</TableCell>
                                        <TableCell className='p-2'>Total Redeem</TableCell>
                                        <TableCell className='p-2'>Status</TableCell>
                                        <TableCell className='p-2'>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>

                                    {ExpiredItems.map((item, index) =>
                                        <TableRow key={index} className='border-b'>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.title}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.category}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.couponId}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.totaluserAvail}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.usedCoupon}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <Chip label={item.status} color={statusStyles[item.status]} variant='tonal' />
                                            </TableCell>

                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>

                            <div className='flex justify-end m-3'>
                                <PaginationRounded
                                    count={Math.ceil(Expiredcoupondata.length / itemsPerPage2)}
                                    page={currentPage2}
                                    onChange={(event, value) => setCurrentPage2(value)}
                                />
                            </div>
                        </TableContainer>
                    </Typography>
                </TabPanel>

                <TabPanel value='4'>
                    <Typography>
                        <TableContainer>
                            <Table className={tableStyles.table}>
                                <TableHead>
                                    <TableRow>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Title
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Category
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>
                                            <TableSortLabel>
                                                Coupon Id
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className='p-2'>Total Coupons</TableCell>
                                        <TableCell className='p-2'>Total Redeem</TableCell>
                                        <TableCell className='p-2'>Status</TableCell>
                                        <TableCell className='p-2'>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>

                                    {RejectedItems.map((item, index) =>
                                        <TableRow key={index} className='border-b'>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.title}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.category}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.couponId}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.totaluserAvail}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <div className='font-medium'>{item.usedCoupon}</div>
                                            </TableCell>
                                            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap '>
                                                <Chip label={item.status} color={statusStyles[item.status]} variant='tonal' />
                                            </TableCell>

                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>

                            <div className='flex justify-end m-3'>
                                <PaginationRounded
                                    count={Math.ceil(Rejectedcoupondata.length / itemsPerPage3)}
                                    page={currentPage3}
                                    onChange={(event, value) => setCurrentPage3(value)}
                                />
                            </div>
                        </TableContainer>
                    </Typography>
                </TabPanel>
            </TabContext>

        </>
    )
}

export default Allcoupon
