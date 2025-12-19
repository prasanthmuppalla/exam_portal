"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockCalendarEvents, type CalendarEvent } from "@/data/mock-data"
import { CalendarIcon, ChevronLeft, ChevronRight, Clock, MapPin, Filter } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [filterType, setFilterType] = useState<CalendarEvent["type"] | "all">("all")

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return mockCalendarEvents.filter((event) => {
      const matchesDate = event.date === dateStr
      const matchesFilter = filterType === "all" || event.type === filterType
      return matchesDate && matchesFilter
    })
  }

  const getEventColor = (type: CalendarEvent["type"]) => {
    switch (type) {
      case "exam":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "club-event":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "holiday":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "deadline":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      case "meeting":
        return "bg-purple-500/10 text-purple-500 border-purple-500/20"
    }
  }

  const getEventBadgeColor = (type: CalendarEvent["type"]) => {
    switch (type) {
      case "exam":
        return "bg-red-500"
      case "club-event":
        return "bg-blue-500"
      case "holiday":
        return "bg-green-500"
      case "deadline":
        return "bg-orange-500"
      case "meeting":
        return "bg-purple-500"
    }
  }

  const filteredUpcomingEvents = mockCalendarEvents
    .filter((event) => {
      const eventDate = new Date(event.date)
      const matchesFilter = filterType === "all" || event.type === filterType
      return eventDate >= new Date() && matchesFilter
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Calendar</h1>
            <p className="mt-1 text-muted-foreground">View and manage academic events</p>
          </div>
          <Select value={filterType} onValueChange={(value) => setFilterType(value as any)}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter events" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              <SelectItem value="exam">Examinations</SelectItem>
              <SelectItem value="club-event">Club Events</SelectItem>
              <SelectItem value="deadline">Deadlines</SelectItem>
              <SelectItem value="meeting">Meetings</SelectItem>
              <SelectItem value="holiday">Holidays</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={previousMonth} className="bg-transparent">
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={nextMonth} className="bg-transparent">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {/* Day headers */}
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}

                  {/* Empty cells for days before month starts */}
                  {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                    <div key={`empty-${index}`} className="aspect-square p-2" />
                  ))}

                  {/* Calendar days */}
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1
                    const events = getEventsForDate(day)
                    const isToday =
                      day === new Date().getDate() &&
                      currentDate.getMonth() === new Date().getMonth() &&
                      currentDate.getFullYear() === new Date().getFullYear()

                    return (
                      <motion.button
                        key={day}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: day * 0.01 }}
                        onClick={() =>
                          setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))
                        }
                        className={`group relative aspect-square rounded-lg border p-2 transition-all hover:border-primary hover:shadow-lg ${
                          isToday ? "border-primary bg-primary/5" : "border-border"
                        }`}
                      >
                        <span
                          className={`text-sm font-medium ${isToday ? "text-primary" : "text-foreground"} ${events.length > 0 ? "font-bold" : ""}`}
                        >
                          {day}
                        </span>
                        {events.length > 0 && (
                          <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 gap-1">
                            {events.slice(0, 3).map((event) => (
                              <div
                                key={event.id}
                                className={`h-1.5 w-1.5 rounded-full ${getEventBadgeColor(event.type)}`}
                              />
                            ))}
                          </div>
                        )}
                      </motion.button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Events */}
          <div>
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>Next scheduled events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredUpcomingEvents.map((event, index) => (
                    <motion.button
                      key={event.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setSelectedEvent(event)}
                      className="w-full rounded-lg border border-border bg-card p-3 text-left transition-all hover:border-primary hover:shadow-md"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-muted">
                          <span className="text-xs font-medium text-muted-foreground">
                            {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                          </span>
                          <span className="text-lg font-bold">{new Date(event.date).getDate()}</span>
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="line-clamp-1 text-sm font-semibold">{event.title}</h4>
                            <Badge variant="outline" className={`shrink-0 ${getEventColor(event.type)}`}>
                              {event.type}
                            </Badge>
                          </div>
                          <p className="line-clamp-1 text-xs text-muted-foreground">{event.description}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{event.time}</span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}

                  {filteredUpcomingEvents.length === 0 && (
                    <div className="rounded-lg border border-dashed border-border p-8 text-center">
                      <CalendarIcon className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No upcoming events</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Event Details Dialog */}
        <AnimatePresence>
          {selectedEvent && (
            <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
              <DialogContent>
                <DialogHeader>
                  <div className="flex items-start justify-between gap-4">
                    <DialogTitle>{selectedEvent.title}</DialogTitle>
                    <Badge variant="outline" className={getEventColor(selectedEvent.type)}>
                      {selectedEvent.type}
                    </Badge>
                  </div>
                  <DialogDescription>{selectedEvent.description}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                      <span>{new Date(selectedEvent.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedEvent.time}</span>
                    </div>
                    {selectedEvent.location && (
                      <div className="flex items-center gap-2 text-sm sm:col-span-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{selectedEvent.location}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setSelectedEvent(null)}>
                      Close
                    </Button>
                    <Button className="flex-1">Add to Calendar</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </AnimatePresence>

        {/* Selected Date Events */}
        <AnimatePresence>
          {selectedDate && (
            <Dialog open={!!selectedDate} onOpenChange={() => setSelectedDate(null)}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Events on {selectedDate.toLocaleDateString()}</DialogTitle>
                  <DialogDescription>All scheduled events for this day</DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                  {getEventsForDate(selectedDate.getDate()).map((event) => (
                    <button
                      key={event.id}
                      onClick={() => {
                        setSelectedDate(null)
                        setSelectedEvent(event)
                      }}
                      className="w-full rounded-lg border border-border p-3 text-left transition-all hover:border-primary hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h4 className="font-semibold">{event.title}</h4>
                          <p className="mt-1 text-sm text-muted-foreground">{event.description}</p>
                          <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{event.time}</span>
                            </div>
                            {event.location && (
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                <span>{event.location}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <Badge variant="outline" className={getEventColor(event.type)}>
                          {event.type}
                        </Badge>
                      </div>
                    </button>
                  ))}
                  {getEventsForDate(selectedDate.getDate()).length === 0 && (
                    <div className="rounded-lg border border-dashed border-border p-8 text-center">
                      <CalendarIcon className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No events scheduled for this day</p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  )
}
