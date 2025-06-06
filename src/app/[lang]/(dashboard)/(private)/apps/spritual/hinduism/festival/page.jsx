'use client'

import HinduismFestival from '@/views/apps/spritual/hinduism/festival'
import React, { useState } from 'react'


const page = () => {
    const [addTemple, setaddTemple] = useState(false)
    return (
        <>
            <HinduismFestival />
        </>
    )
}

export default page
