"use client"

import { forwardRef } from "react"
import { QrCode } from "lucide-react"
import { Card } from "@/components/ui/card"

interface HallTicketData {
  studentName: string
  studentId: string
  examName: string
  examDate: string
  examTime: string
  venue: string
  seat: string
  department: string
  semester: string
  photo?: string
}

interface HallTicketProps {
  data: HallTicketData
}

export const HallTicket = forwardRef<HTMLDivElement, HallTicketProps>(({ data }, ref) => {
  return (
    <Card ref={ref} className="w-full max-w-4xl overflow-hidden border-2 bg-white p-0 text-black">
      {/* Header */}
      <div className="border-b-2 border-black bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl font-bold text-purple-600">
              U
            </div>
            <div>
              <h1 className="text-2xl font-bold">University Academic Portal</h1>
              <p className="text-sm opacity-90">Integrated Examination System</p>
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="border-b border-gray-300 bg-gray-50 px-8 py-4 text-center">
        <h2 className="text-2xl font-bold uppercase tracking-wide">Examination Hall Ticket</h2>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-8 p-8">
        {/* Left Section - Photo & QR Code */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="aspect-square w-full overflow-hidden rounded-lg border-2 border-gray-300 bg-gray-100">
              {data.photo ? (
                <img src={data.photo || "/placeholder.svg"} alt="Student" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-gray-400">
                  <div className="text-center">
                    <div className="text-4xl font-bold">{data.studentName.charAt(0)}</div>
                    <div className="text-xs">Student Photo</div>
                  </div>
                </div>
              )}
            </div>
            <div className="rounded-lg border-2 border-gray-300 bg-gray-50 p-4">
              <div className="flex aspect-square items-center justify-center">
                <QrCode className="h-32 w-32 text-gray-600" />
              </div>
              <p className="mt-2 text-center text-xs text-gray-600">Scan for verification</p>
            </div>
          </div>
        </div>

        {/* Middle & Right Section - Details */}
        <div className="col-span-2 space-y-6">
          {/* Student Details */}
          <div>
            <h3 className="mb-3 border-b-2 border-purple-600 pb-2 text-lg font-bold uppercase text-purple-600">
              Student Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-gray-600">Student Name</p>
                <p className="text-base font-bold">{data.studentName}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Student ID</p>
                <p className="text-base font-bold">{data.studentId}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Department</p>
                <p className="text-base font-bold">{data.department}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Semester</p>
                <p className="text-base font-bold">{data.semester}</p>
              </div>
            </div>
          </div>

          {/* Examination Details */}
          <div>
            <h3 className="mb-3 border-b-2 border-blue-600 pb-2 text-lg font-bold uppercase text-blue-600">
              Examination Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-gray-600">Exam Name</p>
                <p className="text-base font-bold">{data.examName}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Date</p>
                <p className="text-base font-bold">{new Date(data.examDate).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Time</p>
                <p className="text-base font-bold">{data.examTime}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Reporting Time</p>
                <p className="text-base font-bold">30 minutes before</p>
              </div>
            </div>
          </div>

          {/* Venue & Seat */}
          <div>
            <h3 className="mb-3 border-b-2 border-green-600 pb-2 text-lg font-bold uppercase text-green-600">
              Venue & Seating
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-gray-600">Examination Hall</p>
                <p className="text-base font-bold">{data.venue}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-600">Seat Number</p>
                <p className="text-xl font-bold text-green-600">{data.seat}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="border-t-2 border-gray-300 bg-gray-50 px-8 py-4">
        <h4 className="mb-2 font-bold">Important Instructions:</h4>
        <ul className="space-y-1 text-xs text-gray-700">
          <li>• Report to the examination hall 30 minutes before the scheduled time</li>
          <li>• Carry a valid ID proof along with this hall ticket</li>
          <li>• Mobile phones and electronic devices are strictly prohibited</li>
          <li>• Follow all examination rules and regulations</li>
        </ul>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-300 bg-white px-8 py-4">
        <div className="flex items-center justify-between text-xs text-gray-600">
          <p>Generated on: {new Date().toLocaleDateString()}</p>
          <p>© University Academic Portal</p>
        </div>
      </div>
    </Card>
  )
})

HallTicket.displayName = "HallTicket"
