import { ProtectedRoute } from "@/utils/ProtectedRoute"
import MyTicket from "@/views/apps/custmoer-care-ticket/all-tickets/MyTicket"


const MyTickets = async () => {
    return <ProtectedRoute permission={"support_system_my_tickets:view"} ><MyTicket /></ProtectedRoute>
}

export default MyTickets
