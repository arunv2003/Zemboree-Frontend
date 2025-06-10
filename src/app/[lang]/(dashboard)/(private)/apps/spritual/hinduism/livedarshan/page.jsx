'use client'

import LiveDarshan from '@/views/apps/spritual/hinduism/livedarshan'
import React, { useState } from 'react'


const page = () => {
    return (
        <ProtectedRoute permission={"hinduism_live_darshan:view"} >
            <LiveDarshan />
        </ProtectedRoute>
    )
}

export default page
