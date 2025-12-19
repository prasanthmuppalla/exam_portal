"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { GraduationCap, Mail, Lock, ArrowRight, Users, Shield, Grid3x3, Calendar, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { login, type UserRole } from "@/lib/auth"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"

const roleOptions = [
  { value: "student", label: "Student", icon: GraduationCap, description: "Access study materials, hall tickets, and events" },
  { value: "admin", label: "Administrator", icon: Shield, description: "Manage system, analytics, and all operations" },
  { value: "seating-manager", label: "Seating Manager", icon: Grid3x3, description: "Manage exam seating arrangements" },
  { value: "club-coordinator", label: "Club Coordinator", icon: Users, description: "Organize and manage club events" },
] as const

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState<UserRole | "">("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showRoleSelection, setShowRoleSelection] = useState(true)
  const router = useRouter()
  const { signIn } = useAuth()

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role)
    setShowRoleSelection(false)
    // Pre-fill demo credentials based on role
    const demoCredentials = {
      student: "student@university.edu",
      admin: "admin@university.edu",
      "seating-manager": "seating@university.edu",
      "club-coordinator": "club@university.edu",
    }
    setEmail(demoCredentials[role])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const user = login(email, password)
      if (user && user.role === selectedRole) {
        signIn(user)
        router.push("/dashboard")
      } else if (user && user.role !== selectedRole) {
        setError(`This account is not registered as a ${selectedRole.replace('-', ' ')}`)
      } else {
        setError("Invalid email or password")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleBackToRoleSelection = () => {
    setShowRoleSelection(true)
    setSelectedRole("")
    setEmail("")
    setPassword("")
    setError("")
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md px-4"
      >
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-4 inline-flex items-center justify-center rounded-2xl bg-primary p-4"
          >
            <GraduationCap className="h-12 w-12 text-primary-foreground" />
          </motion.div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Portal</h1>
          <p className="mt-2 text-muted-foreground">Integrated Examination Management System</p>
        </div>

        <Card className="border-border/50 backdrop-blur-sm shadow-2xl">
          {showRoleSelection ? (
            <>
              <CardHeader className="text-center">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <CardTitle className="text-2xl bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                    Select Your Role
                  </CardTitle>
                  <CardDescription className="mt-2">
                    Choose your role to access the appropriate dashboard
                  </CardDescription>
                </motion.div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {roleOptions.map((role, index) => {
                    const Icon = role.icon
                    return (
                      <motion.button
                        key={role.value}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        whileHover={{ 
                          scale: 1.02, 
                          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                          transition: { duration: 0.2 }
                        }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleRoleSelect(role.value)}
                        className="group relative flex items-start gap-4 rounded-xl border border-border/50 p-5 text-left transition-all duration-300 hover:border-primary/50 hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-blue-500/10 transition-all duration-300 group-hover:from-primary/20 group-hover:to-blue-500/20">
                          <Icon className="h-7 w-7 text-primary transition-all duration-300 group-hover:scale-110" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg group-hover:text-primary transition-colors duration-300">
                            {role.label}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                            {role.description}
                          </p>
                        </div>
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 to-blue-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-5" />
                      </motion.button>
                    )
                  })}
                </div>
              </CardContent>
            </>
          ) : (
            <>
              <CardHeader>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 mb-4"
                >
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleBackToRoleSelection}
                    className="hover:bg-primary/10 transition-colors duration-200"
                  >
                    ← Back
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <CardTitle className="flex items-center justify-center gap-3 text-2xl">
                    {(() => {
                      const role = roleOptions.find(r => r.value === selectedRole)
                      const Icon = role?.icon || GraduationCap
                      return (
                        <>
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-blue-500/20">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                            Sign in as {role?.label}
                          </span>
                        </>
                      )
                    })()}
                  </CardTitle>
                  <CardDescription className="mt-2">
                    Enter your credentials to access the portal
                  </CardDescription>
                </motion.div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 h-12 border-border/50 focus:border-primary/50 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 h-12 border-border/50 focus:border-primary/50 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>
                  </motion.div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-sm text-destructive"
                    >
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4" />
                        {error}
                      </div>
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Button 
                      type="submit" 
                      className="w-full h-12 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 transition-all duration-200 shadow-lg hover:shadow-xl" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                          Signing in...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Sign in
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      )}
                    </Button>
                  </motion.div>
                </form>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 space-y-6"
                >
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border/50" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-3 text-muted-foreground font-medium">Demo Account</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-gradient-to-r from-muted/50 to-muted/30 border border-border/50 p-4 text-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="font-medium text-green-700 dark:text-green-400">Ready to use</span>
                    </div>
                    <p className="font-medium">Email: <span className="text-primary">{email}</span></p>
                    <p className="text-muted-foreground">Password: <span className="font-mono">password123</span></p>
                  </div>

                  <div className="text-center text-sm">
                    <span className="text-muted-foreground">Don't have an account? </span>
                    <Link href="/register" className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium">
                      Register
                    </Link>
                  </div>
                </motion.div>
              </CardContent>
            </>
          )}
        </Card>
      </motion.div>
    </div>
  )
}
