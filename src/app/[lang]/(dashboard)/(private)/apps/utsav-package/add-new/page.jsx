import { ProtectedRoute } from "@/utils/ProtectedRoute"
import AddNewPackage from "@/views/apps/utsav-package/AddNewPackage"

const UtsavPackagePage = () => {
    return<ProtectedRoute permission={"utsav_package_utsav_package:view"}><AddNewPackage /></ProtectedRoute> 
}

export default UtsavPackagePage
