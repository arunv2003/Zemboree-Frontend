
import { ProtectedRoute } from "@/utils/ProtectedRoute"
import AddPreDefined from "@/views/apps/custmoer-care-ticket/all-tickets/AddPreDefine"

const PreDefinedPage = () => {
    return <ProtectedRoute permission={"support_system_master:view"} ><AddPreDefined /></ProtectedRoute>

}

export default PreDefinedPage
