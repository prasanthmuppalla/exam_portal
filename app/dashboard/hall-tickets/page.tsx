"use client"

import { useState, useRef } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HallTicket } from "@/components/hall-ticket"
import { FileText, Download, Printer, RefreshCw } from "lucide-react"
import { motion } from "framer-motion"
import { useAuth } from "@/hooks/use-auth"

interface HallTicketFormData {
  examName: string
  examDate: string
  examTime: string
  venue: string
  seat: string
  semester: string
}

export default function HallTicketsPage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState<HallTicketFormData>({
    examName: "",
    examDate: "",
    examTime: "",
    venue: "",
    seat: "",
    semester: "",
  })
  const [showPreview, setShowPreview] = useState(false)
  const ticketRef = useRef<HTMLDivElement>(null)

  const handleInputChange = (field: keyof HallTicketFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleGenerate = () => {
    setShowPreview(true)
  }

  const handleDownload = () => {
    // Mock PDF download
    alert("Hall ticket would be downloaded as PDF in production")
  }

  const handlePrint = () => {
    window.print()
  }

  const isFormValid = Object.values(formData).every((value) => value !== "")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Hall Ticket Generation</h1>
          <p className="mt-1 text-muted-foreground">Generate and download your examination hall tickets</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Examination Details
                </CardTitle>
                <CardDescription>Fill in the details to generate your hall ticket</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="examName">Examination Name</Label>
                  <Select value={formData.examName} onValueChange={(value) => handleInputChange("examName", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select examination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mid Semester Examination">Mid Semester Examination</SelectItem>
                      <SelectItem value="End Semester Examination">End Semester Examination</SelectItem>
                      <SelectItem value="Supplementary Examination">Supplementary Examination</SelectItem>
                      <SelectItem value="Special Examination">Special Examination</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="examDate">Exam Date</Label>
                    <Input
                      id="examDate"
                      type="date"
                      value={formData.examDate}
                      onChange={(e) => handleInputChange("examDate", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="examTime">Exam Time</Label>
                    <Input
                      id="examTime"
                      type="time"
                      value={formData.examTime}
                      onChange={(e) => handleInputChange("examTime", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="venue">Examination Hall</Label>
                  <Select value={formData.venue} onValueChange={(value) => handleInputChange("venue", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select venue" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Main Auditorium">Main Auditorium</SelectItem>
                      <SelectItem value="Auditorium A">Auditorium A</SelectItem>
                      <SelectItem value="Auditorium B">Auditorium B</SelectItem>
                      <SelectItem value="Computer Lab 1">Computer Lab 1</SelectItem>
                      <SelectItem value="Computer Lab 2">Computer Lab 2</SelectItem>
                      <SelectItem value="Seminar Hall">Seminar Hall</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="seat">Seat Number</Label>
                    <Input
                      id="seat"
                      placeholder="e.g., A-101"
                      value={formData.seat}
                      onChange={(e) => handleInputChange("seat", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="semester">Semester</Label>
                    <Select value={formData.semester} onValueChange={(value) => handleInputChange("semester", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select semester" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Semester 1">Semester 1</SelectItem>
                        <SelectItem value="Semester 2">Semester 2</SelectItem>
                        <SelectItem value="Semester 3">Semester 3</SelectItem>
                        <SelectItem value="Semester 4">Semester 4</SelectItem>
                        <SelectItem value="Semester 5">Semester 5</SelectItem>
                        <SelectItem value="Semester 6">Semester 6</SelectItem>
                        <SelectItem value="Semester 7">Semester 7</SelectItem>
                        <SelectItem value="Semester 8">Semester 8</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={handleGenerate} disabled={!isFormValid} className="w-full gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Generate Hall Ticket
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Preview */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Preview</CardTitle>
                    <CardDescription>Your hall ticket will appear here</CardDescription>
                  </div>
                  {showPreview && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handlePrint} className="gap-2 bg-transparent">
                        <Printer className="h-4 w-4" />
                        Print
                      </Button>
                      <Button size="sm" onClick={handleDownload} className="gap-2">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {showPreview ? (
                  <div className="space-y-4">
                    <div className="rounded-lg border border-border bg-muted/30 p-4">
                      <div className="scale-[0.7] origin-top-left">
                        <HallTicket
                          ref={ticketRef}
                          data={{
                            studentName: user?.name || "Student Name",
                            studentId: user?.studentId || "STU000000",
                            department: user?.department || "Department",
                            ...formData,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30">
                    <div className="text-center">
                      <FileText className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="text-sm font-medium text-muted-foreground">
                        Fill the form to generate your hall ticket
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Information Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Auto-Generated</h4>
                  <p className="text-sm text-muted-foreground">QR code for verification</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Download className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">PDF Export</h4>
                  <p className="text-sm text-muted-foreground">Download as PDF</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Printer className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Print Ready</h4>
                  <p className="text-sm text-muted-foreground">Optimized for printing</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
