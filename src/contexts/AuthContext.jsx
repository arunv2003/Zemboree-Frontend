"use client"
import AuthService from '@/services/authService'
import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export const flattenPermissions = (permissionsObj) => {
  console.log('permissionsObj', permissionsObj);
  
  const set = new Set()
  for (const [resource, actions] of Object.entries(permissionsObj || {})) {
    actions.forEach(action => set.add(`${resource}:${action}`))
  }
  return set
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [permissions, setPermissions] = useState(new Set())

  // useEffect(() => {
  //   // Load from token/localStorage/session
  //   const userData = JSON.parse(localStorage.getItem('user') || '{}')
  //   setUser(userData)
  //   setPermissions(flattenPermissions(userData?.role?.permissions))
  // }, [])

  const hasPermission = (key) => {
    if (user?.userType === "ADMIN") {
      return true
    }
    
    return permissions.has(key)}
  // In AuthContext.jsx
const [isLoading, setIsLoading] = useState(true)

const fetchUser = async () => {
  setIsLoading(true)
  try {
    const response = await AuthService.getUser()
    setUser(response.data)
    console.log('response', response);
    
    setPermissions(flattenPermissions(response?.data?.role?.permissions))
  } catch (error) {
    console.error('Error fetching user data:', error)
  } finally {
    setIsLoading(false)
  }
} 

  // const fetchUser = async () => {
  //   try {
  //     const response = await AuthService.getUser()
  //     console.log('response', user);
  //       setUser(response)
        
  //       setPermissions(flattenPermissions(response?.role?.permissions))
  //   } catch (error) {
  //     console.error('Error fetching user data:', error)
  //   }
  // }

  return (
    <AuthContext.Provider value={{ user, permissions, hasPermission , fetchUser , isLoading}}>
      {children}
    </AuthContext.Provider>
  )
}

// export const useAuth2 = () => useContext(AuthContext)

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('AuthContext must be used within an AuthContextProvider');
    }
    return context;
};
