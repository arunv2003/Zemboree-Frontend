'use client'
import React, { useState } from 'react'
import PromotionalTable from './PromotionalTable'
import AddModal from './AddModal'
import EditModal from './EditModal'

function Promotional() {

    const [open, setOpen] = useState(false)
    const handleClickOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)

    // 
    const [Editopen, setEditOpen] = useState(false)
    const handleEditOpen = () => setEditOpen(true)
    const handleEditClose = () => setEditOpen(false)


    return (
        <div>
            <h3>Promotional Banners</h3>

            <EditModal Editopen={Editopen} handleEditClose={handleEditClose} handleEditOpen={handleClickOpen} />
            {/*  */}
            <AddModal open={open} handleClickOpen={handleClickOpen} handleClose={handleClose} />
            <PromotionalTable handleClickOpen={handleClickOpen} handleEditOpen={handleEditOpen} />
        </div>
    )
}

export default Promotional
