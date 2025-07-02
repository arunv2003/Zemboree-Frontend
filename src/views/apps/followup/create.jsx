'use client'

import { useState } from "react"

const FollowUpMeetingCreate = () => {
    const [formData, setformData] = useState({
        employeeId: "",
        location: {
            latitude: null,
            longitude: null,
        },
        meeting_with: "",
        decision_person_name: "",
        followup_followby: "",
        business_id: "",
        followup_label: "",
        isScheduled: false,
        next_followup_date: null,
    })
    const [businessDetails, setBusinessDetails] = useState([])
    const handleSearch = async (searchValue) => {
        if (searchValue?.length >= 3) {
            try {
                const response = await CouponRoute.getSearchBusiness({ search: searchValue })
                setBusinessDetails(response.data || [])
            } catch (error) {
                setBusinessDetails([])
            }
        } else {
            setBusinessDetails([])
        }
    }
    return (
        <div>
            <h1>Create Follow Up Meeting</h1>
        </div>
    )
}

export default FollowUpMeetingCreate
