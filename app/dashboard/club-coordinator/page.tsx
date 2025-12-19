"use client"

import { motion } from "framer-motion"
import { Users, Calendar, Trophy, Star, Plus, Eye, Edit, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatCard } from "@/components/stat-card"
import Link from "next/link"

const clubStats = [
  {
    title: "Active Events",
    value: "12",
    icon: Calendar,
    trend: { value: 25, isPositive: true },
  },
  {
    title: "Total Participants",
    value: "847",
    icon: Users,
    trend: { value: 15, isPositive: true },
  },
  {
    title: "Upcoming Events",
    value: "8",
    icon: Star,
    trend: { value: 33, isPositive: true },
  },
  {
    title: "Event Success Rate",
    value: "92%",
    icon: Trophy,
    trend: { value: 5, isPositive: true },
  },
]

const upcomingEvents = [
  {
    id: 1,
    title: "Tech Symposium 2024",
    date: "2024-01-20",
    time: "10:00 AM",
    location: "Main Auditorium",
    participants: 250,
    status: "confirmed",
    category: "technical",
  },
  {
    id: 2,
    title: "Cultural Night",
    date: "2024-01-25",
    time: "06:00 PM",
    location: "Open Ground",
    participants: 400,
    status: "planning",
    category: "cultural",
  },
  {
    id: 3,
    title: "Coding Competition",
    date: "2024-01-28",
    time: "09:00 AM",
    location: "Computer Lab",
    participants: 120,
    status: "confirmed",
    category: "competition",
  },
  {
    id: 4,
    title: "Workshop: AI & ML",
    date: "2024-02-02",
    time: "02:00 PM",
    location: "Seminar Hall",
    participants: 80,
    status: "draft",
    category: "workshop",
  },
]

const recentActivities = [
  {
    id: 1,
    action: "Event approved",
    details: "Tech Symposium 2024 approved by administration",
    time: "2 hours ago",
    type: "approval",
  },
  {
    id: 2,
    action: "New registration",
    details: "45 new participants for Cultural Night",
    time: "4 hours ago",
    type: "registration",
  },
  {
    id: 3,
    action: "Venue booked",
    details: "Main Auditorium reserved for Tech Symposium",
    time: "6 hours ago",
    type: "booking",
  },
  {
    id: 4,
    action: "Budget approved",
    details: "₹50,000 budget approved for Cultural Night",
    time: "1 day ago",
    type: "budget",
  },
]

const quickActions = [
  {
    title: "Create Event",
    description: "Plan and organize new events",
    icon: Plus,
    href: "/dashboard/events/create",
    color: "bg-blue-500",
  },
  {
    title: "Manage Events",
    description: "Edit existing events",
    icon: Edit,
    href: "/dashboard/events",
    color: "bg-green-500",
  },
  {
    title: "View Analytics",
    description: "Event performance metrics",
    icon: TrendingUp,
    href: "/dashboard/events/analytics",
    color: "bg-purple-500",
  },
  {
    title: "Participant List",
    description: "Manage event registrations",
    icon: Users,
    href: "/dashboard/events/participants",
    color: "bg-orange-500",
  },
]

const getCategoryColor = (category: string) => {
  switch (category) {
    case "technical":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
    case "cultural":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
    case "competition":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
    case "workshop":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    case "planning":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    case "draft":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
  }
}

export default function ClubCoordinatorDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Club Coordinator Dashboard</h1>
          <p className="text-muted-foreground">Organize and manage club events</p>
        </div>
        <Badge variant="secondary" className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
          <Users className="mr-1 h-3 w-3" />
          Club Coordinator
        </Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {clubStats.map((stat, index) => (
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
              <CardDescription>Common event management tasks</CardDescription>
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
            <CardDescription>Latest event updates</CardDescription>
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

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Events scheduled for the next month</CardDescription>
            </div>
            <Button asChild>
              <Link href="/dashboard/events/create">
                <Plus className="mr-2 h-4 w-4" />
                Create Event
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {event.date} at {event.time} • {event.location}
                    </p>
                    <p className="text-sm text-muted-foreground">{event.participants} participants</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getCategoryColor(event.category)}>
                    {event.category}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(event.status)}>
                    {event.status}
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Eye className="mr-1 h-3 w-3" />
                    View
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