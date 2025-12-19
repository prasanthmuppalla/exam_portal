"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EventCard } from "@/components/event-card"
import { mockClubEvents, type ClubEvent } from "@/data/mock-data"
import { Plus, Search, Filter } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/hooks/use-auth"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function EventsPage() {
  const { user } = useAuth()
  const [events, setEvents] = useState(mockClubEvents)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null)
  const [showNewEventDialog, setShowNewEventDialog] = useState(false)
  const [filterStatus, setFilterStatus] = useState<"all" | ClubEvent["status"]>("all")

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.club.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === "all" || event.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const handleApprove = (id: string) => {
    setEvents((prev) => prev.map((event) => (event.id === id ? { ...event, status: "approved" as const } : event)))
  }

  const handleReject = (id: string) => {
    setEvents((prev) => prev.map((event) => (event.id === id ? { ...event, status: "rejected" as const } : event)))
  }

  const handleViewEvent = (event: ClubEvent) => {
    setSelectedEvent(event)
  }

  const canManageEvents = user?.role === "admin" || user?.role === "club-coordinator"
  const canApprove = user?.role === "admin"

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Club Events</h1>
            <p className="mt-1 text-muted-foreground">Manage and discover campus events</p>
          </div>
          {canManageEvents && (
            <Button className="gap-2" onClick={() => setShowNewEventDialog(true)}>
              <Plus className="h-4 w-4" />
              Create Event
            </Button>
          )}
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as any)}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Events</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Events</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            {canApprove && <TabsTrigger value="pending">Pending Approval</TabsTrigger>}
          </TabsList>

          <TabsContent value="all">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <EventCard
                    event={event}
                    onView={handleViewEvent}
                    onApprove={canApprove ? handleApprove : undefined}
                    onReject={canApprove ? handleReject : undefined}
                    showActions={canApprove}
                  />
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="upcoming">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents
                .filter((event) => event.status === "approved" && new Date(event.date) > new Date())
                .map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <EventCard event={event} onView={handleViewEvent} />
                  </motion.div>
                ))}
            </div>
          </TabsContent>

          {canApprove && (
            <TabsContent value="pending">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEvents
                  .filter((event) => event.status === "pending")
                  .map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <EventCard
                        event={event}
                        onView={handleViewEvent}
                        onApprove={handleApprove}
                        onReject={handleReject}
                        showActions
                      />
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          )}
        </Tabs>

        {/* Event Details Dialog */}
        <AnimatePresence>
          {selectedEvent && (
            <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{selectedEvent.title}</DialogTitle>
                  <DialogDescription>{selectedEvent.club}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-2 font-semibold">Description</h4>
                    <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <h4 className="mb-1 text-sm font-semibold">Date</h4>
                      <p className="text-sm text-muted-foreground">
                        {new Date(selectedEvent.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <h4 className="mb-1 text-sm font-semibold">Time</h4>
                      <p className="text-sm text-muted-foreground">{selectedEvent.time}</p>
                    </div>
                    <div>
                      <h4 className="mb-1 text-sm font-semibold">Venue</h4>
                      <p className="text-sm text-muted-foreground">{selectedEvent.venue}</p>
                    </div>
                    <div>
                      <h4 className="mb-1 text-sm font-semibold">Organizer</h4>
                      <p className="text-sm text-muted-foreground">{selectedEvent.organizer}</p>
                    </div>
                    {selectedEvent.attendees && (
                      <div>
                        <h4 className="mb-1 text-sm font-semibold">Expected Attendees</h4>
                        <p className="text-sm text-muted-foreground">{selectedEvent.attendees}</p>
                      </div>
                    )}
                    {selectedEvent.budget && (
                      <div>
                        <h4 className="mb-1 text-sm font-semibold">Budget</h4>
                        <p className="text-sm text-muted-foreground">{selectedEvent.budget}</p>
                      </div>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </AnimatePresence>

        {/* New Event Dialog */}
        <Dialog open={showNewEventDialog} onOpenChange={setShowNewEventDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
              <DialogDescription>Fill in the details to submit an event proposal</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input id="title" placeholder="Enter event title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="club">Club Name</Label>
                  <Input id="club" placeholder="Enter club name" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe your event" rows={4} />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="venue">Venue</Label>
                  <Input id="venue" placeholder="Event venue" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="workshop">Workshop</SelectItem>
                      <SelectItem value="competition">Competition</SelectItem>
                      <SelectItem value="cultural">Cultural</SelectItem>
                      <SelectItem value="sports">Sports</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="attendees">Expected Attendees</Label>
                  <Input id="attendees" type="number" placeholder="Number of attendees" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget</Label>
                  <Input id="budget" placeholder="$1000" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setShowNewEventDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit">Submit Proposal</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
