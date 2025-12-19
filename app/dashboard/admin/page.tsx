"use client"

import { motion } from "framer-motion"
import { Users, FileText, Calendar, TrendingUp, Shield, Settings, AlertTriangle, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/stat-card"
import Link from "next/link"

const adminStats = [
  {
    title: "Total Students",
    value: "2,847",
    icon: Users,
    trend: { value: 12, isPositive: true },
  },
  {
    title: "Active Exams",
    value: "23",
    icon: FileText,
    trend: { value: 15, isPositive: true },
  },
  {
    title: "System Alerts",
    value: "7",
    icon: AlertTriangle,
    trend: { value: 22, isPositive: false },
  },
  {
    title: "Completion Rate",
    value: "94.2%",
    icon: CheckCircle,
    trend: { value: 2, isPositive: true },
  },
]

const recentActivities = [
  {
    id: 1,
    action: "New exam scheduled",
    details: "Computer Science Final - CS301",
    time: "2 hours ago",
    type: "exam",
  },
  {
    id: 2,
    action: "Seating arrangement updated",
    details: "Hall A - 150 seats allocated",
    time: "4 hours ago",
    type: "seating",
  },
  {
    id: 3,
    action: "Student registration approved",
    details: "25 new student registrations",
    time: "6 hours ago",
    type: "registration",
  },
  {
    id: 4,
    action: "System maintenance completed",
    details: "Database optimization finished",
    time: "1 day ago",
    type: "system",
  },
]

const quickActions = [
  {
    title: "Manage Users",
    description: "Add, edit, or remove user accounts",
    icon: Users,
    href: "/dashboard/admin/users",
    color: "bg-blue-500",
  },
  {
    title: "System Settings",
    description: "Configure system parameters",
    icon: Settings,
    href: "/dashboard/admin/settings",
    color: "bg-green-500",
  },
  {
    title: "View Analytics",
    description: "Detailed system analytics",
    icon: TrendingUp,
    href: "/dashboard/analytics",
    color: "bg-purple-500",
  },
  {
    title: "Security Center",
    description: "Monitor security and access logs",
    icon: Shield,
    href: "/dashboard/admin/security",
    color: "bg-red-500",
  },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Administrator Dashboard</h1>
          <p className="text-muted-foreground">Manage and monitor the entire system</p>
        </div>
        <Badge variant="secondary" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
          <Shield className="mr-1 h-3 w-3" />
          Admin Access
        </Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {adminStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Link key={action.title} href={action.href}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-accent"
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.color}`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">{action.title}</h3>
                          <p className="text-sm text-muted-foreground">{action.description}</p>
                        </div>
                      </motion.div>
                    </Link>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest system activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.details}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <CardDescription>Current system health and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-medium">Database</p>
                <p className="text-sm text-green-600 dark:text-green-400">Operational</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-medium">API Services</p>
                <p className="text-sm text-green-600 dark:text-green-400">Operational</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900">
                <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="font-medium">Storage</p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400">85% Used</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}