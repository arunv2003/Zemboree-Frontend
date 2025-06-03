import React from 'react'
import GuesTheWord from '@/views/apps/quiz/guesetheword/Category/Main'
function page() {
    return (
        <div>
            <ProtectedRoute permission={"quiz_guesstheword:view"}>
                <GuesTheWord />
            </ProtectedRoute>
        </div>
    )
}

export default page
