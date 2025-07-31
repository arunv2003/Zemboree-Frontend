"use client";

import { Grid, Skeleton } from "@mui/material";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";

const SetUserCheck = ({ children }) => {
  const { data: session, status } = useSession();
  const [mounted, setMounted] = useState(false);
  const [isInterceptorReady, setIsInterceptorReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const interceptorRef = useRef(null);

  // Run only on client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Attach interceptor after mount + session ready
  useEffect(() => {
    if (!mounted || status === "loading") return;

    if (interceptorRef.current !== null) {
      axios.interceptors.request.eject(interceptorRef.current);
    }

    const interceptor = axios.interceptors.request.use(
      (config) => {
        let token = session?.accessToken || sessionStorage.getItem("user_token");

        if (session?.accessToken) {
          token = session.accessToken;
          sessionStorage.setItem("user_token", token);
        }

        if (token) config.headers["Authorization"] = `Bearer ${token}`;
        else delete config.headers["Authorization"];

        return config;
      },
      (error) => Promise.reject(error)
    );

    interceptorRef.current = interceptor;
    setIsInterceptorReady(true);

    return () => {
      if (interceptorRef.current !== null) {
        axios.interceptors.request.eject(interceptorRef.current);
        interceptorRef.current = null;
      }
    };
  }, [mounted, status, session?.accessToken]);

  // Handle redirects after mount
  useEffect(() => {
    if (!mounted || status === "loading") return;

    if (status === "unauthenticated" && !pathname.includes("/login")) {
      sessionStorage.removeItem("user_token");
      if (pathname !== "/en/login") router.replace("/en/login");
    }

    if (status === "authenticated" && pathname.includes("/login")) {
      if (session?.accessToken) {
        sessionStorage.setItem("user_token", session.accessToken);
      }
      if (pathname !== "/en/dashboards/crm") router.replace("/en/dashboards/crm");
    }
  }, [mounted, status, pathname, router, session]);

  const isReady = mounted && status !== "loading" && isInterceptorReady;

  // Render only after hydration is safe
  if (!isReady) {
     return (
      <div className="flex flex-col sm:flex-row h-screen w-full overflow-hidden">
        <div className="hidden sm:block w-[250px] p-4">
          <Skeleton variant="rectangular" height={50} width="80%" sx={{ borderRadius: 2 }} />
          {[...Array(14)].map((_, i) => (
            <Skeleton key={i} variant="text" height={50} width="90%" sx={{ borderRadius: 2 }} />
          ))}
        </div>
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
