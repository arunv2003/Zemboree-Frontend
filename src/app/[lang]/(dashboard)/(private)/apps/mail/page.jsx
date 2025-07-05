import { ProtectedRoute } from '@/utils/ProtectedRoute'
import React from 'react'
import Mailpage from '@/views/apps/mail/Mailpage.jsx'

function page() {
    return (

        <>
            <ProtectedRoute permission={'mail:view'}>
                <Mailpage />
            </ProtectedRoute>
        </>
    )
}

export default page
