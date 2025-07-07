import { ProtectedRoute } from "@/utils/ProtectedRoute"
import CreateOrder from "@/views/apps/utsav-package/CreateOrder"


const CreateOrderPage = () => {
    return <ProtectedRoute permission={""}> <CreateOrder /></ProtectedRoute>
       
}

export default CreateOrderPage
