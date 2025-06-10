import { ProtectedRoute } from '@/utils/ProtectedRoute'
import UserActivity from '@/views/apps/quiz/activityTracker/userActivity'
import React from 'react'

function page() {
    return (
        <ProtectedRoute permission={"quiz_activitytracker:view"}>
            <div>
                <UserActivity />
            </div>
        </ProtectedRoute>
    )
}

export default page
