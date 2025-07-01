'use client'
import React, { useEffect, useState } from 'react'
import WithdrawTable from './WithdrawTable'
import AddModal from './AddModal'
import WithdrawService from '@/services/event/event_mgmt/WithdrawService'

function Withdraw() {
    const [open, setOpen] = useState(false)
    const handleClickOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)
    const [data, setdata] = useState([]);

    const getdata = async () => {
        const response = await WithdrawService.Get();
        setdata(response.data || []);
    }

    useEffect(() => {
        getdata()
    }, []);


    return (
        <div>

            <AddModal open={open} handleClose={handleClose} getdata={getdata} handleClickOpen={handleClickOpen} />
            <WithdrawTable data={data} getdata={getdata} handleClickOpen={handleClickOpen} />
        </div>
    )
}

export default Withdraw
