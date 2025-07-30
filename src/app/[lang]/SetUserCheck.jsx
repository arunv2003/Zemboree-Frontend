"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Box, Grid, Skeleton } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { usePathname } from 'next/navigation';

const SetUserCheck = ({ children }) => {
  const { fetchUser, user, isLoading } = useAuth();
  const [isMounted, setIsMounted] = useState(false);
  const route = useRouter();
  const pathname = usePathname();
  

  useEffect(() => {
    setIsMounted(true);
    console.log("SetUserCheck mounted");
    
    // if (!user) fetchUser();
    
    if (sessionStorage.getItem("user_token") === null && pathname !== "/en/login") {
      console.log("No user token found, redirecting to login");
      window.location.href = "/login";
      return;
    }else {
      if(pathname !== '/en/login') fetchUser();
    }
  }, []);

  if (!isMounted || isLoading) {
    return (
      <div className="flex flex-col sm:flex-row h-screen w-full overflow-hidden">
        {/* Sidebar: hidden on mobile, shown on sm+ */}
        <div className="hidden sm:block w-[250px] p-4">
          <Skeleton variant="rectangular" height={50} width="80%" sx={{ borderRadius: 2 }} />
          {[...Array(14)].map((_, i) => (
            <Skeleton key={i} variant="text" height={50} width="90%" sx={{ borderRadius: 2 }} />
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-6 w-full">
          <Skeleton variant="rectangular" height={45} width="100%" className="mb-8" />

          <Grid container spacing={2}>
            {[...Array(5)].map((_, i) => (
              <Grid item xs={12} sm={6} md={4} lg={2.4} key={i}>
                <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 4 }} />
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={2} sx={{ marginTop: 5 }}>
            <Grid item xs={12} md={7}>
              <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 4 }} />
            </Grid>
            <Grid item xs={12} md={5}>
              <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 4 }} />
            </Grid>
          </Grid>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default SetUserCheck;
