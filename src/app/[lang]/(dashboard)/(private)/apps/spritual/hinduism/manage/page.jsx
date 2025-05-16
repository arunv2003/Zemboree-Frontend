'use client'
import { EmployeeFormProvider } from '@/contexts/EmployeeFormContext'
import { TempleFormProvider } from '@/contexts/TempleFormContext'
import HinduismManage from '@/views/apps/spritual/hinduism/manage'
import AddTemple from '@/views/apps/spritual/hinduism/manage/AddTemple'
import React, { useState } from 'react'

const page = () => {
    const [addTemple, setaddTemple] = useState(false)
    return (
        // <ProtectedRoute permission="employees_all_employees:view">
        <TempleFormProvider onSuccess={() => setaddTemple(false)}>
            {addTemple ? <AddTemple handleAddView={() => setaddTemple(false)} /> : <HinduismManage handleAddEmployee={() => setaddTemple(true)} />}
        </ TempleFormProvider>
        // </ProtectedRoute>
    )
}

export default page
