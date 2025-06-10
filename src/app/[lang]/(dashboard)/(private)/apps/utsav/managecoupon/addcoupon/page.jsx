import AddcouponModal from '@/views/apps/utsav/managecoupon/addcouponmodal'
import React from 'react'
import { ProtectedRoute } from '@/utils/ProtectedRoute'

function addcoupon() {
  return (
    <ProtectedRoute permission={"utsav:managecoupon:add"}>
      <AddcouponModal />
    </ProtectedRoute>

  )
}

export default addcoupon
