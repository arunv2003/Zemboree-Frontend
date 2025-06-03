import React from 'react'
import SubCategory from '@/views/apps/quiz/funAndLearn/SubCategory/SubCategory.jsx'
function page() {
    return (
        <div>
            <ProtectedRoute permission={"quiz_funAndLearn:view"}>
                <SubCategory />
            </ProtectedRoute>
        </div>
    )
}

export default page
