import { ProtectedRoute } from '@/utils/ProtectedRoute'
import CategoryBug from '@/views/apps/bug/category'
import React from 'react'

const BugCategory = () => {
  return (
    <ProtectedRoute permission="bug_category:view">
      <CategoryBug />
    </ProtectedRoute>
  )
}

export default BugCategory
