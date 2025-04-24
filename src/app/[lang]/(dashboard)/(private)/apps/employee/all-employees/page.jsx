'use client'
import AllEmployee from '@/views/apps/employee/all-employees/AllEmployee'
import React, { useState } from 'react'

const Employee = () => {
  const [addEmployee, setaddEmployee] = useState(false)
  return (
    <div>
      {addEmployee ? <div><h1>Add</h1> <button onClick={() => setaddEmployee(false)} >Save</button> </div> : <AllEmployee handleAddEmployee={() => setaddEmployee(true)} />}
    </div>
  )
}

export default Employee

