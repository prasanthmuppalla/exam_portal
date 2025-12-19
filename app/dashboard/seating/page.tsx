"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { SeatingChart } from "@/components/seating-chart"
import { Grid3x3, Users, Shuffle, Download, FileSpreadsheet, Plus } from "lucide-react"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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

export default function SeatingAllocationPage() {
  const [rows, setRows] = useState(8)
  const [cols, setCols] = useState(10)
  const [roomName, setRoomName] = useState("Examination Hall A")
  const [studentList, setStudentList] = useState("")
  const [seats, setSeats] = useState<Seat[]>([])
  const [hasGenerated, setHasGenerated] = useState(false)

  const handleGenerateSeating = () => {
    // Parse student list
    const students = studentList
      .split("\n")
      .filter((line) => line.trim())
      .map((line) => {
        const [id, name] = line.split(",").map((s) => s.trim())
        return { id, name }
      })

    // Generate seats
    const newSeats: Seat[] = []
    let studentIndex = 0

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const seatId = `${String.fromCharCode(65 + row)}-${col + 1}`
        const hasStudent = studentIndex < students.length

        newSeats.push({
          id: seatId,
          row,
          col,
          student: hasStudent ? students[studentIndex] : undefined,
          status: hasStudent ? "occupied" : "empty",
        })

        if (hasStudent) studentIndex++
      }
    }

    setSeats(newSeats)
    setHasGenerated(true)
  }

  const handleRandomize = () => {
    if (seats.length === 0) return

    const occupiedSeats = seats.filter((s) => s.status === "occupied")
    const emptySeats = seats.filter((s) => s.status === "empty")

    // Shuffle students
    const students = occupiedSeats.map((s) => s.student).filter((s) => s !== undefined)
    for (let i = students.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[students[i], students[j]] = [students[j], students[i]]
    }

    // Reassign to seats
    const newSeats = [...seats]
    let studentIndex = 0

    for (let i = 0; i < newSeats.length && studentIndex < students.length; i++) {
      if (newSeats[i].status === "occupied" || newSeats[i].status === "empty") {
        newSeats[i] = {
          ...newSeats[i],
          student: students[studentIndex],
          status: "occupied",
        }
        studentIndex++
      }
    }

    setSeats(newSeats)
  }

  const handleExport = () => {
    // Mock CSV export
    const csv = seats
      .filter((s) => s.status === "occupied")
      .map((s) => `${s.id},${s.student?.id},${s.student?.name}`)
      .join("\n")

    const blob = new Blob([`Seat,Student ID,Student Name\n${csv}`], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "seating-plan.csv"
    a.click()
  }

  const totalSeats = rows * cols
  const occupiedSeats = seats.filter((s) => s.status === "occupied").length
  const emptySeats = seats.filter((s) => s.status === "empty").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Seating Allocation</h1>
          <p className="mt-1 text-muted-foreground">Manage examination hall seating arrangements</p>
        </div>

        <Tabs defaultValue="create" className="space-y-6">
          <TabsList>
            <TabsTrigger value="create">Create New</TabsTrigger>
            <TabsTrigger value="manage">Manage Existing</TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Configuration */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
                <Card className="sticky top-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Grid3x3 className="h-5 w-5" />
                      Configuration
                    </CardTitle>
                    <CardDescription>Set up the seating layout</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="roomName">Room Name</Label>
                      <Input
                        id="roomName"
                        placeholder="Examination Hall A"
                        value={roomName}
                        onChange={(e) => setRoomName(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="rows">Rows</Label>
                        <Input
                          id="rows"
                          type="number"
                          min="1"
                          max="20"
                          value={rows}
                          onChange={(e) => setRows(Number(e.target.value))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cols">Columns</Label>
                        <Input
                          id="cols"
                          type="number"
                          min="1"
                          max="20"
                          value={cols}
                          onChange={(e) => setCols(Number(e.target.value))}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="students">Student List</Label>
                      <Textarea
                        id="students"
                        placeholder="Enter one student per line:&#10;STU001, John Doe&#10;STU002, Jane Smith&#10;STU003, Bob Johnson"
                        rows={8}
                        value={studentList}
                        onChange={(e) => setStudentList(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">Format: StudentID, Name</p>
                    </div>

                    <Button onClick={handleGenerateSeating} className="w-full gap-2">
                      <Shuffle className="h-4 w-4" />
                      Generate Seating
                    </Button>

                    {hasGenerated && (
                      <div className="space-y-2">
                        <Button onClick={handleRandomize} variant="outline" className="w-full gap-2 bg-transparent">
                          <Shuffle className="h-4 w-4" />
                          Randomize
                        </Button>
                        <Button onClick={handleExport} variant="outline" className="w-full gap-2 bg-transparent">
                          <Download className="h-4 w-4" />
                          Export CSV
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Preview */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2 space-y-6"
              >
                {/* Stats */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Grid3x3 className="h-4 w-4" />
                          Total Seats
                        </div>
                        <p className="text-3xl font-bold">{totalSeats}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          Occupied
                        </div>
                        <p className="text-3xl font-bold text-primary">{occupiedSeats}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Plus className="h-4 w-4" />
                          Available
                        </div>
                        <p className="text-3xl font-bold text-muted-foreground">{emptySeats}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Seating Chart */}
                {hasGenerated ? (
                  <SeatingChart seats={seats} rows={rows} cols={cols} roomName={roomName} />
                ) : (
                  <Card>
                    <CardContent className="flex min-h-[500px] items-center justify-center">
                      <div className="text-center">
                        <Grid3x3 className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                        <h3 className="text-lg font-semibold">No Seating Plan Generated</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Configure the settings and add students to generate a seating plan
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="manage">
            <Card>
              <CardContent className="flex min-h-[400px] items-center justify-center">
                <div className="text-center">
                  <FileSpreadsheet className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="text-lg font-semibold">Existing Seating Plans</h3>
                  <p className="mt-1 text-sm text-muted-foreground">View and manage previously created seating plans</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
