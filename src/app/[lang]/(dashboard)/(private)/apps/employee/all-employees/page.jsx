'use client'
import AddEmployee from '@/views/apps/employee/all-employees/AddEmployee'
import AllEmployee from '@/views/apps/employee/all-employees/AllEmployee'
import React, { useState } from 'react'

const Employee = () => {
  const [addEmployee, setaddEmployee] = useState(false)
  return (
    <div>
      {addEmployee ? <AddEmployee handleAddView={() => setaddEmployee(false)} /> : <AllEmployee handleAddEmployee={() => setaddEmployee(true)} />}
    </div>
  )
}

export default Employee

