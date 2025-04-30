'use client'
import { EmployeeFormProvider } from '@/contexts/EmployeeFormContext'
import AddEmployee from '@/views/apps/employee/all-employees/AddEmployee'
import AllEmployee from '@/views/apps/employee/all-employees/AllEmployee'
import React, { useEffect, useState } from 'react'

const Employee = () => {
  const [addEmployee, setaddEmployee] = useState(false)
  return (
    <EmployeeFormProvider onSuccess={() => setaddEmployee(false)}>

      {addEmployee ? <AddEmployee handleAddView={() => setaddEmployee(false)} /> : <AllEmployee handleAddEmployee={() => setaddEmployee(true)} />}

    </ EmployeeFormProvider>
  )
}


export default Employee
