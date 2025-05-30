import { ProtectedRoute } from '@/utils/ProtectedRoute'
import Entry from '@/views/apps/quiz/dailyQuiz/Entry'
import React from 'react'

function page() {
    return (
        <div>
            <ProtectedRoute permission={"quiz_daily_quiz:view"}>
                <Entry />
            </ProtectedRoute>
        </div>
    )
}

export default page
