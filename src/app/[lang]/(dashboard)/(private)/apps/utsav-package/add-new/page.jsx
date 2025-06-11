import { ProtectedRoute } from "@/utils/ProtectedRoute"
import AddNewPackage from "@/views/apps/utsav-package/AddNewPackage"

const UtsavPackagePage = () => {
    return <ProtectedRoute permission={""}><AddNewPackage /></ProtectedRoute>
}

export default UtsavPackagePage
