"use client"
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

const SetUserCheck = () => {
    const { fetchUser, user } = useAuth();
    useEffect(() => {
      (async () => {
        if (!user) {
          await fetchUser()
        }
      }
      )()
    }
      , [user, fetchUser])
  return <></>
}
export default SetUserCheck
