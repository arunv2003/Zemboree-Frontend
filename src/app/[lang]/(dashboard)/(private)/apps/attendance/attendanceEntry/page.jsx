'use client'

import { ProtectedRoute } from "@/utils/ProtectedRoute"
import AttendanceFilters from "@/views/apps/attendance/AttendanceFillter"

const officeShifts = async () => {
  return <ProtectedRoute permission={"attendance_attendance_filter:view"}><AttendanceFilters /></ProtectedRoute>
}



export default officeShifts

