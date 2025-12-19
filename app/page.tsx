"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { clearAllSessions } from "@/lib/auth"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Always clear sessions and start fresh from login
    clearAllSessions()
    router.push("/login")
  }, [router])

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      <div className="text-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="text-muted-foreground">Loading Academic Portal...</p>
      </div>
    </div>
  )
}
