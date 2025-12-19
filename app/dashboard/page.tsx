"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useAuth } from "@/hooks/use-auth"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Calendar, FileText, Users, TrendingUp, Award, Clock, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
    // Let all users access the main dashboard - they can navigate to role-specific ones via sidebar
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  // Different stats based on role
  const getStatsForRole = () => {
    switch (user.role) {
      case "student":
        return [
          { title: "Current CGPA", value: "8.75", icon: TrendingUp, trend: { value: 5, isPositive: true } },
          { title: "Upcoming Exams", value: "3", icon: Calendar },
          { title: "Study Hours", value: "24h", icon: Clock, trend: { value: 12, isPositive: true } },
          { title: "Completed Courses", value: "12", icon: Award },
        ]
      case "admin":
        return [
          { title: "Total Students", value: "2,458", icon: Users, trend: { value: 8, isPositive: true } },
          { title: "Active Exams", value: "8", icon: FileText },
          { title: "Club Events", value: "15", icon: Calendar, trend: { value: 25, isPositive: true } },
          { title: "Pending Approvals", value: "6", icon: CheckCircle2 },
        ]
      case "seating-manager":
        return [
          { title: "Total Seats", value: "1,250", icon: Users },
          { title: "Allocated", value: "856", icon: CheckCircle2, trend: { value: 68, isPositive: true } },
          { title: "Available Rooms", value: "28", icon: Award },
          { title: "Upcoming Exams", value: "5", icon: Calendar },
        ]
      case "club-coordinator":
        return [
          { title: "Active Events", value: "8", icon: Calendar },
          { title: "Total Members", value: "342", icon: Users, trend: { value: 15, isPositive: true } },
          { title: "Pending Proposals", value: "3", icon: FileText },
          { title: "This Month", value: "12", icon: TrendingUp },
        ]
      default:
        return []
    }
  }

  const stats = getStatsForRole()

  const recentActivity = [
    { action: "Exam hall ticket generated", time: "2 hours ago", icon: FileText },
    { action: "New study material uploaded", time: "5 hours ago", icon: BookOpen },
    { action: "Event proposal submitted", time: "1 day ago", icon: Users },
    { action: "Seating allocation updated", time: "2 days ago", icon: Calendar },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 p-6"
        >
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="mt-2 text-muted-foreground">Here's what's happening with your account today.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={stat.title} {...stat} delay={index * 0.1} />
          ))}
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Frequently used features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {user.role === "student" && (
                <>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/hall-tickets">
                      <FileText className="mr-2 h-4 w-4" />
                      Generate Hall Ticket
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/study">
                      <BookOpen className="mr-2 h-4 w-4" />
                      View Study Materials
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/calendar">
                      <Calendar className="mr-2 h-4 w-4" />
                      Check Exam Schedule
                    </Link>
                  </Button>
                </>
              )}
              {user.role === "admin" && (
                <>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/events">
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Review Event Proposals
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/seating">
                      <Users className="mr-2 h-4 w-4" />
                      Manage Seating
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/analytics">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      View Analytics
                    </Link>
                  </Button>
                </>
              )}
              {user.role === "seating-manager" && (
                <>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/seating">
                      <Users className="mr-2 h-4 w-4" />
                      Create Seating Plan
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/calendar">
                      <Calendar className="mr-2 h-4 w-4" />
                      Schedule Exams
                    </Link>
                  </Button>
                </>
              )}
              {user.role === "club-coordinator" && (
                <>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/events">
                      <FileText className="mr-2 h-4 w-4" />
                      Submit Event Proposal
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href="/dashboard/calendar">
                      <Calendar className="mr-2 h-4 w-4" />
                      View Event Calendar
                    </Link>
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <activity.icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
