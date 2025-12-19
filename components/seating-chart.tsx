"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"

interface Seat {
  id: string
  row: number
  col: number
  student?: {
    id: string
    name: string
  }
  status: "occupied" | "empty" | "reserved"
}

interface SeatingChartProps {
  seats: Seat[]
  rows: number
  cols: number
  roomName: string
}

export function SeatingChart({ seats, rows, cols, roomName }: SeatingChartProps) {
  const getSeatColor = (status: Seat["status"]) => {
    switch (status) {
      case "occupied":
        return "bg-primary text-primary-foreground"
      case "reserved":
        return "bg-accent text-accent-foreground"
      case "empty":
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card className="p-6">
      <div className="mb-6 text-center">
        <h3 className="text-lg font-bold">{roomName}</h3>
        <p className="text-sm text-muted-foreground">Seating Layout</p>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-flex flex-col gap-2">
          {/* Front/Board indicator */}
          <div className="mb-4 rounded-lg bg-muted px-4 py-2 text-center text-sm font-medium">
            Front / Examination Board
          </div>

          {/* Seats Grid */}
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex gap-2">
              <div className="flex w-8 items-center justify-center text-sm font-medium text-muted-foreground">
                {String.fromCharCode(65 + rowIndex)}
              </div>
              {Array.from({ length: cols }).map((_, colIndex) => {
                const seat = seats.find((s) => s.row === rowIndex && s.col === colIndex)
                if (!seat) return <div key={colIndex} className="h-12 w-12" />

                return (
                  <motion.div
                    key={seat.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (rowIndex * cols + colIndex) * 0.01 }}
                    className={`group relative h-12 w-12 cursor-pointer rounded-lg ${getSeatColor(seat.status)} flex items-center justify-center text-xs font-medium transition-all hover:scale-110 hover:shadow-lg`}
                    title={seat.student ? seat.student.name : "Empty"}
                  >
                    {seat.status === "occupied" ? (
                      <>
                        <span>{seat.id}</span>
                        {seat.student && (
                          <div className="absolute -top-16 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg group-hover:block">
                            <div className="font-medium">{seat.student.name}</div>
                            <div className="text-xs text-muted-foreground">{seat.student.id}</div>
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="opacity-50">{seat.id}</span>
                    )}
                  </motion.div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center justify-center gap-6 border-t border-border pt-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-primary" />
          <span className="text-sm text-muted-foreground">Occupied</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-accent" />
          <span className="text-sm text-muted-foreground">Reserved</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-muted" />
          <span className="text-sm text-muted-foreground">Empty</span>
        </div>
      </div>
    </Card>
  )
}
