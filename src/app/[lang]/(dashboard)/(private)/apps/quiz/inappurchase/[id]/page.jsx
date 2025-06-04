import { ProtectedRoute } from '@/utils/ProtectedRoute'
import React from 'react'

function page() {
    return (
        <ProtectedRoute permission={"quiz_inappurchase:view"}>
            <div>
                <InAppPurchase />
            </div>
        </ProtectedRoute>
    )
}

export default page
