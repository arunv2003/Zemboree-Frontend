"use client";

import { Grid, Skeleton } from "@mui/material";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";

const SetUserCheck = ({ children }) => {
  const { data: session, status } = useSession();
  const [isMounted, setIsMounted] = useState(false);
  const [isInterceptorReady, setIsInterceptorReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);

    if (status === "loading") return;

    // ✅ Attach interceptor after session is resolved
    const interceptor = axios.interceptors.request.use(
      (config) => {
        if (typeof window !== "undefined") {
   
          if (session?.accessToken) {
            config.headers["Authorization"] = `Bearer ${session.accessToken}`;
          }     
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    setIsInterceptorReady(true); // ✅ interceptor is now ready

    return () => {
      axios.interceptors.request.eject(interceptor);
    };
  }, [session?.accessToken, status]);

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated" && !pathname.includes("/login")) {
      sessionStorage.removeItem("user_token");
      if (pathname !== "/en/login") {
        router.replace("/en/login");
      }
    }

    if (status === "authenticated" && pathname.includes("/login")) {
      if (session?.accessToken) {
        sessionStorage.setItem("user_token", session.accessToken);
      }
      if (pathname !== "/en/dashboards/crm") {
        router.replace("/en/dashboards/crm");
      }
    }
  }, [status, pathname, router, session]);

  // ✅ Block rendering until session & interceptor ready
  if (!isMounted || status === "loading" || !isInterceptorReady) {
    return (
      <div className="flex flex-col sm:flex-row h-screen w-full overflow-hidden">
        <div className="hidden sm:block w-[250px] p-4">
          <Skeleton variant="rectangular" height={50} width="80%" sx={{ borderRadius: 2 }} />
          {[...Array(14)].map((_, i) => (
            <Skeleton key={i} variant="text" height={50} width="90%" sx={{ borderRadius: 2 }} />
          ))}
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default SetUserCheck;
