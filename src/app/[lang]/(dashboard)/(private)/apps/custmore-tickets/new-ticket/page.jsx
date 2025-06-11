import { ProtectedRoute } from "@/utils/ProtectedRoute"
import NewTicket from "@/views/apps/custmoer-care-ticket/all-tickets/NewTicket"


const NewTickets = async () => {
    return <ProtectedRoute permission={"support_system_all_tickets:view"} ><NewTicket /></ProtectedRoute>
}

export default NewTickets
