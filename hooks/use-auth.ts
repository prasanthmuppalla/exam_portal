"use client"

import { useState, useEffect } from "react"
import { type User, getCurrentUser, setCurrentUser, clearCurrentUser } from "@/lib/auth"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    setIsLoading(false)
  }, [])

  const signIn = (user: User) => {
    setUser(user)
    setCurrentUser(user)
  }

  const signOut = () => {
    setUser(null)
    clearCurrentUser()
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    signIn,
    signOut,
  }
}
