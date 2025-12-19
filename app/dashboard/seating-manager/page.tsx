"use client"

import { motion } from "framer-motion"
import { Grid3x3, Users, MapPin, Calendar, Clock, CheckCircle, AlertCircle, Building } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/stat-card"
import Link from "next/link"

const seatingStats = [
  {
    title: "Total Halls",
    value: "12",
    icon: Building,
    trend: { value: 9, isPositive: true },
  },
  {
    title: "Available Seats",
    value: "1,847",
    icon: Grid3x3,
    trend: { value: 8, isPositive: true },
  },
  {
    title: "Allocated Students",
    value: "1,623",
    icon: Users,
    trend: { value: 12, isPositive: true },
  },
  {
    title: "Pending Assignments",
    value: "224",
    icon: Clock,
    trend: { value: 18, isPositive: false },
  },
]

const upcomingExams = [
  {
    id: 1,
    subject: "Computer Science - CS301",
    date: "2024-01-15",
    time: "09:00 AM",
    hall: "Hall A",
    students: 150,
    status: "allocated",
  },
  {
    id: 2,
    subject: "Mathematics - MATH201",
    date: "2024-01-16",
    time: "02:00 PM",
    hall: "Hall B",
    students: 120,
    status: "pending",
  },
  {
    id: 3,
    subject: "Physics - PHY101",
    date: "2024-01-17",
    time: "10:00 AM",
    hall: "Hall C",
    students: 180,
    status: "allocated",
  },
  {
    id: 4,
    subject: "Chemistry - CHEM102",
    date: "2024-01-18",
    time: "01:00 PM",
    hall: "Hall D",
    students: 95,
    status: "pending",
  },
]

const hallStatus = [
  { name: "Hall A", capacity: 200, occupied: 150, status: "active" },
  { name: "Hall B", capacity: 150, occupied: 120, status: "active" },
  { name: "Hall C", capacity: 180, occupied: 180, status: "full" },
  { name: "Hall D", capacity: 120, occupied: 0, status: "available" },
  { name: "Hall E", capacity: 250, occupied: 200, status: "active" },
  { name: "Hall F", capacity: 100, occupied: 0, status: "maintenance" },
]

const quickActions = [
  {
    title: "Create Seating Plan",
    description: "Generate new seating arrangements",
    icon: Grid3x3,
    href: "/dashboard/seating/create",
    color: "bg-blue-500",
  },
  {
    title: "Manage Halls",
    description: "Add or modify examination halls",
    icon: Building,
    href: "/dashboard/seating/halls",
    color: "bg-green-500",
  },
  {
    title: "View Allocations",
    description: "Review current seat assignments",
    icon: MapPin,
    href: "/dashboard/seating",
    color: "bg-purple-500",
  },
  {
    title: "Generate Reports",
    description: "Export seating reports",
    icon: CheckCircle,
    href: "/dashboard/seating/reports",
    color: "bg-orange-500",
  },
]

export default function SeatingManagerDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Seating Manager Dashboard</h1>
          <p className="text-muted-foreground">Manage examination seating arrangements</p>
        </div>
        <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
          <Grid3x3 className="mr-1 h-3 w-3" />
          Seating Manager
        </Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {seatingStats.map((stat, index) => (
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
              <CardDescription>Common seating management tasks</CardDescription>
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

        {/* Hall Status */}
        <Card>
          <CardHeader>
            <CardTitle>Hall Status</CardTitle>
            <CardDescription>Current hall occupancy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {hallStatus.map((hall) => (
                <div key={hall.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        hall.status === "active"
                          ? "bg-green-500"
                          : hall.status === "full"
                          ? "bg-red-500"
                          : hall.status === "maintenance"
                          ? "bg-yellow-500"
                          : "bg-gray-500"
                      }`}
                    />
                    <span className="text-sm font-medium">{hall.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{hall.occupied}/{hall.capacity}</p>
                    <p className="text-xs text-muted-foreground">
                      {Math.round((hall.occupied / hall.capacity) * 100)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Exams */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Examinations</CardTitle>
          <CardDescription>Seating arrangements for scheduled exams</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingExams.map((exam) => (
              <div key={exam.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{exam.subject}</h3>
                    <p className="text-sm text-muted-foreground">
                      {exam.date} at {exam.time} • {exam.hall}
                    </p>
                    <p className="text-sm text-muted-foreground">{exam.students} students</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={exam.status === "allocated" ? "default" : "secondary"}
                    className={
                      exam.status === "allocated"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }
                  >
                    {exam.status === "allocated" ? (
                      <CheckCircle className="mr-1 h-3 w-3" />
                    ) : (
                      <AlertCircle className="mr-1 h-3 w-3" />
                    )}
                    {exam.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    {exam.status === "allocated" ? "View" : "Assign"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}