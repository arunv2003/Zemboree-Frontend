// 'use client'

// import {
//     Dialog,
//     DialogActions,
//     DialogContent,
//     DialogContentText,
//     DialogTitle,
//     MenuItem,
// } from '@mui/material';
// import { useParams } from 'next/navigation'
// import React, { useEffect, useState } from 'react'
// import Historytable from './historytable'
// import CustomTextField from '@/@core/components/mui/TextField'
// import CouponRoute from '@/services/utsav/managecoupon/manage'
// import RedeemRoute from '@/services/utsav/managecoupon/redeem.services'
// import { Button, TextField } from '@mui/material'
// import userRegister from '@/services/customers/createService';

// function Redeemhistory() {
//     const { id } = useParams()
//     console.log(id)
//     const [showcoupon, setshowcoupon] = useState([]);

//     const [RedeemData, setRedeemData] = useState({});
//     // redeemcode sent
//     const [sendCode, setsendCode] = useState();

//     // response redeem
//     const [RedeemMsg, setRedeemMsg] = useState({});

//     // users

//     const [AllUser, setAllUser] = useState([]);

//     const [ShowUser, setShowUser] = useState([]);
//     const [openConfirm, setOpenConfirm] = useState(false);

//     const handleOpenConfirm = () => {
//         setOpenConfirm(true);
//     };

//     const handleCloseConfirm = () => {
//         setOpenConfirm(false);
//     };

//     const handleConfirmRedeem = () => {
//         SentCodeFun();
//         setOpenConfirm(false);
//     };





//     useEffect(() => {
//         const editid = async () => {
//             const result = await CouponRoute.getdatabyid(id)
//             const data = result.data

//             setshowcoupon({
//                 ...data
//             })
//         }

//         editid()
//     }, [])



//     console.log(RedeemData.customerId, "id");


//     const getUserByid = async () => {
//         const res = await userRegister.getsingle(RedeemData.customerId)
//         setShowUser(res.data);
//         console.log(res.data)
//     }

//     useEffect(() => {
//         getUserByid()
//     }, [])


//     // gen Coupon code

//     const postRedeem = async () => {
//         console.log(sendCode.customerId);
//         const getcode = await RedeemRoute.PostCoupon({ couponId: id, customerId: sendCode.customerId });
//         console.log(getcode)
//         setRedeemData(getcode.data)
//         getUserByid()

//     }



//     const getsubmitcode = () => {


//         setsendCode({
//             couponcode: RedeemData.couponcode,
//             couponId: RedeemData.couponId,
//             customerId: RedeemData.customerId


//         });


//     }

//     const [customerId, setcustomerId] = useState({});


//     const SentCodeFun = async () => {
//         const res = await RedeemRoute.sendCodeData(sendCode);
//         // console.log(res);
//         setRedeemMsg(res.data);

//         // console.log(sendCode, "hey");
//     }




//     // 

//     const AllUsers = async () => {
//         const res = await userRegister.allusers();
//         console.log(res.data);
//         setAllUser(res.data);
//     }


//     useEffect(() => {
//         AllUsers()
//     }, []);





//     // console.log(RedeemData)
//     return (
//         <>


//             {/* confirm */}

//             <Dialog
//                 open={openConfirm}
//                 onClose={handleCloseConfirm}
//             >
//                 <DialogTitle>Confirm Redemption</DialogTitle>
//                 <DialogContent>
//                     <DialogContentText>
//                         Are you sure you want to redeem this coupon?
//                     </DialogContentText>
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleCloseConfirm} color="primary">
//                         Cancel
//                     </Button>
//                     <Button onClick={handleConfirmRedeem} color="primary" variant="contained">
//                         Yes, Redeem
//                     </Button>
//                 </DialogActions>
//             </Dialog>




















//             <div>
//                 <div className='flex flex-col mx-2'>
//                     <h2 className='mx-2'>Redeem:</h2>
//                     <div className='m-2'>
//                         <CustomTextField
//                             className='w-96'
//                             label='Coupon Name:'
//                             value={showcoupon.title}
//                             // fullWidth
//                             multiline
//                             rows={1} // Increase this for more height
//                             variant='outlined'
//                             disabled
//                         />
//                     </div>
//                     {/* <p>
//                         <span className=' mx-2 font-bold'>Coupon Name:</span>
//                         {showcoupon.title}
//                     </p> */}

//                 </div>


//                 <div className='flex flex-row justify-between '>
//                     <div className='flex flex-col m-2'>

//                         <div className=' mr-4'>
//                             <CustomTextField
//                                 className='m-2 w-96'
//                                 select
//                                 name='customerId'
//                                 label='Customer Id'
//                                 id='controlled-select'
//                                 // onChange={onAddcoupon}
//                                 value={AllUser.email}
//                                 onChange={e => setsendCode({ ...sendCode, customerId: e.target.value })}


//                             // value={addcoupondata.vouchertype || ''}
//                             >
//                                 {[...new Map(AllUser.map(item => [item.email, item])).values()].map(type => (
//                                     <MenuItem key={type._id} value={type._id}>
//                                         {type.email}
//                                     </MenuItem>
//                                 ))}
//                             </CustomTextField>
//                         </div>









//                         <div className='flex m-2'>

//                             <div>
//                                 <Button variant='contained' onClick={postRedeem}>
//                                     Genrate Code
//                                 </Button>
//                             </div>

//                             <div className='mx-2'>
//                                 <CustomTextField
//                                     className=''
//                                     name='user_id'
//                                     // label='Code:'
//                                     onChange={''}
//                                     value={RedeemData.couponcode}
//                                     // fullWidth
//                                     multiline
//                                     rows={1} // Increase this for more height
//                                     variant='outlined'
//                                     disabled
//                                 />
//                             </div>

//                         </div>

//                         {/* redeem button */}

//                         <div className='mx-2 flex'>
//                             <Button
//                                 variant="contained"
//                                 onClick={(() => {
//                                     getsubmitcode(), handleOpenConfirm()
//                                 })}
//                                 disabled={!RedeemData.couponcode}
//                             >
//                                 Redeem
//                             </Button>


//                             {RedeemMsg.message ? (
//                                 <div className='mx-2 text-center border-2 border-gray-500 rounded p-2'>
//                                     {RedeemMsg.message}
//                                 </div>
//                             ) : null}


//                         </div>



//                     </div>



//                     <div className='flex flex-col'>
//                         <div className='border-2  border-gray-500 rounded p-2 m-2 w-96'>
//                             <p>
//                                 <span className='font-bold m-2'>User ID:</span>{ShowUser.email}
//                             </p>
//                             <p>
//                                 <span className='font-bold m-2'>Name:</span>{ShowUser.firstName}
//                             </p>
//                             <p>
//                                 <span className='font-bold m-2'>City:</span>lko
//                             </p>
//                         </div>
//                         <div className='border-2 border-gray-500 rounded p-2 m-2 w-96'>
//                             <p>
//                                 <span className='font-bold m-2'>Coupon Per User Assigned:</span>
//                                 {showcoupon.user_assigned}
//                             </p>
//                             <p>
//                                 <span className='font-bold m-2'>Used Coupon:</span>
//                                 {showcoupon.usedCoupon}
//                             </p>
//                             <p>
//                                 <span className='font-bold m-2'>Balance Coupon:</span>
//                                 {showcoupon.user_assigned}
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </div >
//         </>
//     )
// }

// export default Redeemhistory


'use client'

import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    MenuItem,
    Button,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Historytable from './historytable';
import CustomTextField from '@/@core/components/mui/TextField';
import CouponRoute from '@/services/utsav/managecoupon/manage';
import { Autocomplete, TextField } from '@mui/material';

import RedeemRoute from '@/services/utsav/managecoupon/redeem.services';
import userRegister from '@/services/customers/createService';

function Redeemhistory() {
    const { id } = useParams();
    const [showcoupon, setshowcoupon] = useState({});
    const [RedeemData, setRedeemData] = useState({});
    const [sendCode, setsendCode] = useState({});
    const [RedeemMsg, setRedeemMsg] = useState({});
    const [AllUser, setAllUser] = useState([]);
    const [ShowUser, setShowUser] = useState({});
    const [openConfirm, setOpenConfirm] = useState(false);
    const [inputValue, setInputValue] = useState('');


    const balance = (showcoupon.user_assigned || 0) - (showcoupon.usedCoupon || 0);

    // Fetch coupon by ID
    const fetchCoupon = async () => {
        const result = await CouponRoute.getdatabyid(id);
        setshowcoupon(result.data);

        const today = new Date();
        const expiryDate = new Date(result.data.expiryDate);
        if (expiryDate < today.setHours(0, 0, 0, 0)) {
            // Redirect if the coupon has expired
            router.push('/apps/utsav/managecoupon');  // Change '/path-to-redirect' to the page where you want to redirect
        }
    };

    useEffect(() => {

        fetchCoupon();
    }, [id]);

    // Fetch all users
    useEffect(() => {
        const fetchAllUsers = async () => {
            const res = await userRegister.allusers();
            setAllUser(res.data);
        };
        fetchAllUsers();
    }, []);

    // Fetch selected user
    useEffect(() => {
        if (sendCode?.customerId) {
            getUserByid(sendCode.customerId);
        }
    }, [sendCode?.customerId]);

    const getUserByid = async (userId) => {
        const res = await userRegister.getsingle(userId);
        setShowUser(res.data);
    };


    const [getmsg, setgetmsg] = useState([]);

    const postRedeem = async () => {
        const getcode = await RedeemRoute.PostCoupon({
            couponId: id,
            customerId: sendCode.customerId,
        });

        console.log(getcode, "dkdk")
        if (getcode.data == null) {
            setgetmsg(getcode);
            // console.log(getcode)
            // console.log(getcode.message);
            return;
        }
        setRedeemData(getcode.data);
        console.log(getcode, "existing")
    };


    // console.log(getmsg)
    const getsubmitcode = () => {
        setsendCode({
            couponcode: RedeemData.couponcode,
            couponId: RedeemData.couponId,
            customerId: RedeemData.customerId,
        });
    };

    const SentCodeFun = async () => {
        try {
            const res = await RedeemRoute.sendCodeData(sendCode);
            setRedeemMsg(res.data);
            console.log(res);
        } catch (error) {
            console.log(error, 'njdjndnj')
        }

        // console.log(res)
    };
    // console.log(RedeemMsg, "sjddkkk")


    const handleOpenConfirm = () => setOpenConfirm(true);
    const handleCloseConfirm = () => setOpenConfirm(false);
    const handleConfirmRedeem = async () => {
        await SentCodeFun();
        await fetchCoupon(); // Refresh data after redeem
        setRedeemData({}); // Clear code if needed
        setOpenConfirm(false);

    };







    // console.log(AllUser, "sjknks")

    return (
        <>
            {/* Confirm Dialog */}
            <Dialog open={openConfirm} onClose={handleCloseConfirm}>
                <DialogTitle>Confirm Redemption</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to redeem this coupon?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseConfirm} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={handleConfirmRedeem} color="primary" variant="contained">
                        Yes, Redeem
                    </Button>
                </DialogActions>
            </Dialog>

            <div className="flex flex-col mx-2">
                <h2 className="mx-2">Redeem:</h2>
                <div className="m-2">
                    <CustomTextField
                        className="w-96"
                        label="Coupon Name:"
                        value={showcoupon.title || ''}
                        multiline
                        rows={1}
                        variant="outlined"
                        disabled
                    />
                </div>
            </div>

            <div className="flex flex-row justify-between">
                <div className="flex flex-col m-2">


                    <Autocomplete
                        className="m-2 w-96"
                        options={
                            inputValue.length >= 3
                                ? AllUser.filter((user) =>
                                    user.phone?.toString().includes(inputValue)
                                )
                                : []
                        }
                        getOptionLabel={(option) => `${option.phone} - ${option.email}`}
                        onChange={(event, newValue) => {
                            if (newValue) {
                                setsendCode({ ...sendCode, customerId: newValue._id });
                            } else {
                                setsendCode({ ...sendCode, customerId: '' });
                            }
                        }}
                        inputValue={inputValue}
                        onInputChange={(event, newInputValue) => {
                            setInputValue(newInputValue);
                        }}
                        renderInput={(params) => (
                            <TextField {...params} label="Search by Customer Mobile" variant="outlined" />
                        )}
                    />






                    {/* Generate Coupon Code */}
                    <div className="flex m-2">
                        <Button variant="contained" onClick={postRedeem}>
                            Generate Code
                        </Button>
                        <div className="mx-2">
                            <CustomTextField
                                // value={RedeemData.couponcode || ''}
                                value={RedeemData?.couponcode || ''}

                                multiline
                                rows={1}
                                variant="outlined"
                                disabled
                            />
                        </div>
                    </div>

                    {/* Redeem Button */}
                    <div className="mx-2 flex items-center">
                        <Button
                            variant="contained"
                            onClick={() => {
                                getsubmitcode();
                                handleOpenConfirm();
                            }}
                            disabled={!RedeemData.couponcode}
                        >
                            Redeem
                        </Button>

                        {/* {balance <= 0 && (
                            <div className="text-red-500 ml-4">No balance left to redeem</div>
                        )} */}

                        {RedeemMsg?.message ? (
                            <div className='mx-2 text-center border-2 border-gray-500 rounded p-2'>
                                {RedeemMsg.message}
                            </div>
                        ) : null}

                        {RedeemData?.message ? (
                            <div className='mx-2 text-center border-2 border-gray-500 rounded p-2'>
                                {RedeemData.message}
                            </div>
                        ) : null}
                        {/* {getmsg ? (
                            <div className='mx-2 text-center border-2 border-gray-500 rounded p-2'>
                                {getmsg}
                            </div>
                        ) : null} */}

                        {getmsg?.message && (
                            <div className="mx-2 text-center border-2 border-gray-500 rounded p-2">
                                {getmsg.message}
                            </div>
                        )}



                    </div>
                </div>

                {/* User Info & Coupon Info */}
                <div className="flex flex-col">
                    <div className="border-2 border-gray-500 rounded p-2 m-2 w-96">
                        <p>
                            <span className="font-bold m-2">User Email:</span> {ShowUser.email}
                        </p>
                        <p>
                            <span className="font-bold m-2">Name:</span> {ShowUser.firstName}
                        </p>
                        <p>
                            <span className="font-bold m-2">City:</span> {ShowUser.city?.name}
                        </p>
                    </div>
                    <div className="border-2 border-gray-500 rounded p-2 m-2 w-96">
                        <p>
                            <span className="font-bold m-2">Coupon Per User Assigned:</span>
                            {showcoupon.user_assigned}
                        </p>
                        <p>
                            <span className='font-bold m-2'>Used Coupon:</span>
                            {RedeemData?.usedCoupon}
                        </p>

                        <p>
                            <span className="font-bold m-2">Balance Coupon:</span>
                            {RedeemData?.balanceCoupon}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Redeemhistory;
