'use client'

import { useState } from "react"
import { Compose } from "./Compose"
import EmailPage from "./Email"


function Mailpage() {
    // States
    const [open, setOpen] = useState(false)
    const handleClickOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)
    return (

        <div>
            <Compose open={open} handleClose={handleClose} />
            <EmailPage handleClickOpen={handleClickOpen} open={open} handleClose={handleClose} />
        </div>
    )
}

export default Mailpage
