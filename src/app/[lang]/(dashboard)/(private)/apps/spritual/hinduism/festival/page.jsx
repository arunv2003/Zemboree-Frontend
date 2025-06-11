'use client'

import { ProtectedRoute } from '@/utils/ProtectedRoute'
import HinduismFestival from '@/views/apps/spritual/hinduism/festival'
import React, { useState } from 'react'


const page = () => {
    const [addTemple, setaddTemple] = useState(false)
    return (
        <ProtectedRoute permission={"hinduism_festival:view"} >
            <HinduismFestival />
        </ProtectedRoute>
    )
}

export default page
