"use client"
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

const SetUserCheck = ({ children }) => {
  const { fetchUser, user, isLoading } = useAuth();
  useEffect(() => {
    (async () => {
      if (!user) {
        await fetchUser()
      }
    }
    )()
  }
    , [user])
  if (isLoading) return <>Loading...</>
  return <>{children}</>
}
export default SetUserCheck
