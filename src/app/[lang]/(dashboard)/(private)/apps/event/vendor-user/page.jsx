'use client'

import React from 'react'
import Index from "@/views/apps/event/vendor-user/index"
import { ScannerProvider } from "@/services/event/scannerUser/ScannerContext"  // ✅ use curly braces

function Page() {
    return (
        <ScannerProvider>
            <Index />
        </ScannerProvider>
    )
}

export default Page
