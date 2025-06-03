import React from 'react'
import MainQues from '@/views/apps/quiz/contest/Question/MainQues'

function page() {
    return (
        <div>
            <ProtectedRoute permission={"quiz_contest:view"}>
                <MainQues />
            </ProtectedRoute>
        </div>
    )
}

export default page
