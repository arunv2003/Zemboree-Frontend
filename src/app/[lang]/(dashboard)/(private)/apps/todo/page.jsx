// import TodoBoard from '@/views/apps/todo/TodoBoard'
"use client"
import React from 'react'

import dynamic from 'next/dynamic'

// Disable SSR to avoid hydration mismatches
const TodoBoard = dynamic(() => import('@/views/apps/todo/TodoBoard'), { ssr: false })


const Todo = () => {
  return (
    <div>
      <TodoBoard />
    </div>
  )
}

export default Todo
