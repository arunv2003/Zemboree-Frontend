"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";

const SetUserCheck = ({ children }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  
  // State management - all hooks called consistently
  const [mounted, setMounted] = useState(false);
  const [isInterceptorReady, setIsInterceptorReady] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const interceptorRef = useRef(null);
  const hasRedirectedRef = useRef(false);

  // Memoize computed values to prevent unnecessary re-renders
  const isLoading = useMemo(() => status === "loading", [status]);
  const isAuthenticated = useMemo(() => status === "authenticated", [status]);
  const isUnauthenticated = useMemo(() => status === "unauthenticated", [status]);
  const isOnLoginPage = useMemo(() => pathname.includes("/login"), [pathname]);
  const shouldRedirectToLogin = useMemo(() => 
    isUnauthenticated && !isOnLoginPage, 
    [isUnauthenticated, isOnLoginPage]
  );
  const shouldRedirectToDashboard = useMemo(() => 
    isAuthenticated && isOnLoginPage, 
    [isAuthenticated, isOnLoginPage]
  );

  // Mount effect - runs once
  useEffect(() => {
    setMounted(true);
    console.log("SetUserCheck mounted");
    
    // Reset navigation state on mount
    return () => {
      hasRedirectedRef.current = false;
      setIsNavigating(false);
    };
  }, []);

  // Token management effect
  const manageToken = useCallback((token) => {
    // Only access sessionStorage on client side
    if (typeof window !== 'undefined') {
      if (token) {
        sessionStorage.setItem("user_token", token);
        console.log("Token stored in sessionStorage");
      } else {
        sessionStorage.removeItem("user_token");
        console.log("Token removed from sessionStorage");
      }
    }
  }, []);

  // Axios interceptor effect - only setup when we have a session
  useEffect(() => {
    if (!mounted || isLoading) {
      console.log("Skipping interceptor setup - not mounted or still loading");
      return;
    }

    // Only setup interceptor if we have an authenticated session
    if (status !== "authenticated" || !session?.accessToken) {
      console.log("Skipping interceptor setup - no authenticated session or token");
      setIsInterceptorReady(false);
      return;
    }

    // Clean up existing interceptor
    if (interceptorRef.current !== null) {
      console.log("Ejecting previous interceptor");
      axios.interceptors.request.eject(interceptorRef.current);
      interceptorRef.current = null;
    }

    console.log("Setting up axios interceptor with token:", session.accessToken);

    // Setup new interceptor only when we have a valid token
    const interceptor = axios.interceptors.request.use(
      (config) => {
        const token = session?.accessToken;
        console.log("Interceptor processing request with token:", !!token);
        
        if (token) {
          config.headers["Authorization"] = `Bearer ${token}`;
          manageToken(token);
          console.log("Authorization header set successfully");
        } else {
          console.warn("No token available in interceptor");
          delete config.headers["Authorization"];
          manageToken(null);
        }
        
        return config;
      },
      (error) => {
        console.error("Request interceptor error:", error);
        return Promise.reject(error);
      }
    );

    interceptorRef.current = interceptor;
    setIsInterceptorReady(true);
    console.log("Axios interceptor setup complete with token");

    return () => {
      if (interceptorRef.current !== null) {
        console.log("Cleaning up axios interceptor");
        axios.interceptors.request.eject(interceptorRef.current);
        interceptorRef.current = null;
      }
      setIsInterceptorReady(false);
    };
  }, [mounted, isLoading, status, session?.accessToken, manageToken]);

  // Navigation effect with debouncing
  useEffect(() => {
    console.log('Navigation effect triggered:', {
      mounted,
      isLoading,
      isNavigating,
      shouldRedirectToLogin,
      shouldRedirectToDashboard,
      status,
      pathname
    });

    if (!mounted || isLoading || isNavigating) {
      return;
    }

    let timeoutId;

    const handleNavigation = async () => {
      try {
        setIsNavigating(true);
        console.log('Starting navigation handling...');

        if (shouldRedirectToLogin && !hasRedirectedRef.current) {
          console.log("Redirecting to login page");
          hasRedirectedRef.current = true;
          manageToken(null);
          await router.replace("/en/login");
        } else if (shouldRedirectToDashboard && !hasRedirectedRef.current) {
          console.log("Redirecting to CRM dashboard");
          hasRedirectedRef.current = true;
          if (session?.accessToken) {
            manageToken(session.accessToken);
          }
          await router.replace("/en/dashboards/crm");
        } else {
          console.log('No navigation needed, user is in correct place');
          // If no navigation is needed, reset the navigating state immediately
          setIsNavigating(false);
          return;
        }
      } catch (error) {
        console.error("Navigation error:", error);
        setIsNavigating(false);
      } finally {
        // Reset navigation state after a delay only if navigation occurred
        timeoutId = setTimeout(() => {
          setIsNavigating(false);
          hasRedirectedRef.current = false;
        }, 1000);
      }
    };

    // Debounce navigation to prevent rapid redirects
    const debounceTimeout = setTimeout(handleNavigation, 100);

    return () => {
      clearTimeout(debounceTimeout);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [
    mounted, 
    isLoading, 
    isNavigating,
    shouldRedirectToLogin, 
    shouldRedirectToDashboard, 
    router, 
    session?.accessToken,
    manageToken,
    status,
    pathname
  ]);

  // Ready state - only ready when we have proper authentication state
  const isReady = useMemo(() => {
    // Don't render children until we have a definitive auth state
    const hasDefinitiveAuthState = status === "authenticated" || status === "unauthenticated";
    const ready = mounted && !isLoading && hasDefinitiveAuthState && isInterceptorReady;
    
    console.log('SetUserCheck isReady check:', {
      mounted,
      isLoading,
      status,
      hasDefinitiveAuthState,
      ready,
      pathname,
      hasToken: !!session?.accessToken
    });
    
    return ready;
  }, [mounted, isLoading, status, pathname, session?.accessToken , isInterceptorReady]);

  // Custom Skeleton component to avoid MUI hydration issues
  const CustomSkeleton = ({ width = "100%", height = 20, className = "", style = {} }) => (
    <div
      className={`animate-pulse bg-gray-300 rounded ${className}`}
      style={{
        width,
        height: typeof height === 'number' ? `${height}px` : height,
        ...style
      }}
    />
  );

  // Simple loading skeleton using custom components
  const LoadingSkeleton = useCallback(() => (
    <div className="flex flex-col sm:flex-row h-screen w-full overflow-hidden">
      {/* Sidebar skeleton */}
      <div className="hidden sm:block w-64 p-4 space-y-2">
        <CustomSkeleton width="80%" height={50} style={{ marginBottom: '8px' }} />
        {Array.from({ length: 14 }, (_, i) => (
          <CustomSkeleton 
            key={i} 
            width="90%" 
            height={40} 
            style={{ marginBottom: '4px' }}
          />
        ))}
      </div>
      
      {/* Main content skeleton */}
      <div className="flex-1 p-4 sm:p-6 w-full">
        {/* Top bar skeleton */}
        <CustomSkeleton width="100%" height={45} style={{ marginBottom: '32px' }} />
        
        {/* Cards grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-6">
          {Array.from({ length: 5 }, (_, i) => (
            <CustomSkeleton key={i} height={120} />
          ))}
        </div>
        
        {/* Bottom grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4" style={{ marginTop: '24px' }}>
          <div className="md:col-span-7">
            <CustomSkeleton height={400} />
          </div>
          <div className="md:col-span-5">
            <CustomSkeleton height={400} />
          </div>
        </div>
      </div>
    </div>
  ), []);

  console.log('SetUserCheck final render decision:', { 
    isReady, 
    mounted, 
    status, 
    pathname,
    hasToken: !!session?.accessToken,
    isInterceptorReady 
  });

  // Show loading state during transitions OR if not mounted OR while auth is loading
  if (!isReady || !mounted) {
    console.log('Showing skeleton - isReady:', isReady, 'mounted:', mounted, 'status:', status);
    return <LoadingSkeleton />;
  }

  console.log('Rendering children - auth state is definitive and ready');
  return <>{children}</>;
};

export default SetUserCheck;
