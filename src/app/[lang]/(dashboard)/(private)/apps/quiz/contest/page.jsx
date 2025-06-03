import React from 'react'
import ContestMain from '@/views/apps/quiz/contest/ContestMain'
function page() {
    return (
        <div>
            <ProtectedRoute permission={"quiz_contest:view"}>
                <ContestMain />
            </ProtectedRoute>
        </div>
    )
}

export default page
