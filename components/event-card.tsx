"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Users, DollarSign, Eye, CheckCircle2, XCircle } from "lucide-react"
import type { ClubEvent } from "@/data/mock-data"

interface EventCardProps {
  event: ClubEvent
  onView: (event: ClubEvent) => void
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
  showActions?: boolean
}

export function EventCard({ event, onView, onApprove, onReject, showActions }: EventCardProps) {
  const getStatusColor = (status: ClubEvent["status"]) => {
    switch (status) {
      case "approved":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "rejected":
        return "bg-red-500/10 text-red-500 border-red-500/20"
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Workshop: "bg-blue-500/10 text-blue-500",
      Competition: "bg-purple-500/10 text-purple-500",
      Cultural: "bg-pink-500/10 text-pink-500",
      Sports: "bg-orange-500/10 text-orange-500",
    }
    return colors[category] || "bg-gray-500/10 text-gray-500"
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-xl">{event.title}</CardTitle>
            <p className="text-sm font-medium text-muted-foreground">{event.club}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Badge variant="outline" className={getStatusColor(event.status)}>
              {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
            </Badge>
            <Badge variant="outline" className={getCategoryColor(event.category)}>
              {event.category}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="line-clamp-2 text-sm text-muted-foreground">{event.description}</p>

        <div className="grid gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{event.venue}</span>
          </div>
          {event.attendees && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{event.attendees} attendees</span>
            </div>
          )}
          {event.budget && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>{event.budget}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent" onClick={() => onView(event)}>
            <Eye className="h-4 w-4" />
            View Details
          </Button>

          {showActions && event.status === "pending" && (
            <>
              {onApprove && (
                <Button size="sm" className="gap-2 bg-green-500 hover:bg-green-600" onClick={() => onApprove(event.id)}>
                  <CheckCircle2 className="h-4 w-4" />
                  Approve
                </Button>
              )}
              {onReject && (
                <Button size="sm" variant="destructive" className="gap-2" onClick={() => onReject(event.id)}>
                  <XCircle className="h-4 w-4" />
                  Reject
                </Button>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
