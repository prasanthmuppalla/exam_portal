"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, Calendar, BookOpen } from "lucide-react"
import { motion } from "framer-motion"

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="mt-1 text-muted-foreground">System-wide insights and reports</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Total Students", value: "2,458", icon: Users, trend: "+8%" },
            { title: "Active Events", value: "15", icon: Calendar, trend: "+25%" },
            { title: "Study Materials", value: "342", icon: BookOpen, trend: "+12%" },
            { title: "Completion Rate", value: "94%", icon: TrendingUp, trend: "+3%" },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                      <p className="text-sm text-green-500">{stat.trend} from last month</p>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                      <stat.icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Detailed Analytics</CardTitle>
            <CardDescription>Comprehensive system reports and insights</CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <TrendingUp className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="text-lg font-semibold">Advanced Analytics Dashboard</h3>
              <p className="mt-1 text-sm text-muted-foreground">Charts and detailed reports would appear here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
