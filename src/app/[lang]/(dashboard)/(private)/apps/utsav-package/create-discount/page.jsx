
import { ProtectedRoute } from "@/utils/ProtectedRoute"
import AddDiscount from "@/views/apps/utsav-package/AddDiscountCode"

const DiscountPage = () => {
    return <ProtectedRoute permission = {""}><AddDiscount /></ProtectedRoute>
    
}

export default DiscountPage
