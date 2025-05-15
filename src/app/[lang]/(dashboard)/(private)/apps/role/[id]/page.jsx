'use client'

import EditRole from '@/views/apps/permission/editRole'
import { useParams } from 'next/navigation'
import React from 'react'

const EditRolePage = () => {
    //get the id from the url
    const { id } = useParams()
  return (
    <EditRole id={id} />
  )
}

export default EditRolePage
