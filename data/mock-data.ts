export interface StudyMaterial {
  id: string
  title: string
  subject: string
  type: "pdf" | "video" | "article" | "slides"
  uploadDate: string
  size?: string
  url: string
}

export interface MindMapNode {
  id: string
  label: string
  children?: MindMapNode[]
  x?: number
  y?: number
}

export interface ClubEvent {
  id: string
  title: string
  club: string
  description: string
  date: string
  time: string
  venue: string
  status: "pending" | "approved" | "rejected"
  organizer: string
  category: string
  attendees?: number
  budget?: string
}

export interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  type: "exam" | "club-event" | "holiday" | "deadline" | "meeting"
  description: string
  location?: string
}

export const mockStudyMaterials: StudyMaterial[] = [
  {
    id: "1",
    title: "Data Structures Complete Guide",
    subject: "Computer Science",
    type: "pdf",
    uploadDate: "2024-01-15",
    size: "2.4 MB",
    url: "#",
  },
  {
    id: "2",
    title: "Algorithms Lecture Series",
    subject: "Computer Science",
    type: "video",
    uploadDate: "2024-01-10",
    size: "450 MB",
    url: "#",
  },
  {
    id: "3",
    title: "Database Management Systems",
    subject: "Computer Science",
    type: "slides",
    uploadDate: "2024-01-08",
    size: "5.2 MB",
    url: "#",
  },
  {
    id: "4",
    title: "Operating Systems Concepts",
    subject: "Computer Science",
    type: "pdf",
    uploadDate: "2024-01-05",
    size: "3.8 MB",
    url: "#",
  },
  {
    id: "5",
    title: "Machine Learning Fundamentals",
    subject: "AI & ML",
    type: "article",
    uploadDate: "2024-01-03",
    url: "#",
  },
]

export const mockMindMap: MindMapNode = {
  id: "root",
  label: "Computer Science Syllabus",
  children: [
    {
      id: "ds",
      label: "Data Structures",
      children: [
        { id: "ds-1", label: "Arrays & Lists" },
        { id: "ds-2", label: "Trees & Graphs" },
        { id: "ds-3", label: "Hash Tables" },
      ],
    },
    {
      id: "algo",
      label: "Algorithms",
      children: [
        { id: "algo-1", label: "Sorting" },
        { id: "algo-2", label: "Searching" },
        { id: "algo-3", label: "Dynamic Programming" },
      ],
    },
    {
      id: "db",
      label: "Database Systems",
      children: [
        { id: "db-1", label: "SQL Fundamentals" },
        { id: "db-2", label: "Normalization" },
        { id: "db-3", label: "Transactions" },
      ],
    },
    {
      id: "os",
      label: "Operating Systems",
      children: [
        { id: "os-1", label: "Process Management" },
        { id: "os-2", label: "Memory Management" },
        { id: "os-3", label: "File Systems" },
      ],
    },
  ],
}

export const mockClubEvents: ClubEvent[] = [
  {
    id: "1",
    title: "Tech Talk: AI in Education",
    club: "Computer Science Club",
    description: "An engaging discussion on how AI is transforming the education sector",
    date: "2024-02-15",
    time: "14:00",
    venue: "Auditorium A",
    status: "approved",
    organizer: "Emily Chen",
    category: "Workshop",
    attendees: 120,
    budget: "$500",
  },
  {
    id: "2",
    title: "Annual Coding Competition",
    club: "Programming Society",
    description: "24-hour hackathon for students to showcase their coding skills",
    date: "2024-02-20",
    time: "09:00",
    venue: "Computer Lab 1",
    status: "pending",
    organizer: "Alex Johnson",
    category: "Competition",
    budget: "$1000",
  },
  {
    id: "3",
    title: "Cultural Night 2024",
    club: "Cultural Society",
    description: "Celebrating diversity through music, dance, and food",
    date: "2024-03-05",
    time: "18:00",
    venue: "Main Hall",
    status: "pending",
    organizer: "Sarah Williams",
    category: "Cultural",
    attendees: 250,
    budget: "$2000",
  },
  {
    id: "4",
    title: "Career Guidance Workshop",
    club: "Placement Cell",
    description: "Industry experts sharing insights on career paths and opportunities",
    date: "2024-02-10",
    time: "15:00",
    venue: "Seminar Hall",
    status: "approved",
    organizer: "Mark Thompson",
    category: "Workshop",
    attendees: 80,
    budget: "$300",
  },
  {
    id: "5",
    title: "Sports Day",
    club: "Sports Committee",
    description: "Inter-department sports competition",
    date: "2024-02-25",
    time: "08:00",
    venue: "Sports Ground",
    status: "rejected",
    organizer: "John Doe",
    category: "Sports",
    budget: "$800",
  },
]

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Mid Semester Examination",
    date: "2024-02-15",
    time: "09:00",
    type: "exam",
    description: "Mid semester examination for all departments",
    location: "Main Auditorium",
  },
  {
    id: "2",
    title: "Tech Talk: AI in Education",
    date: "2024-02-15",
    time: "14:00",
    type: "club-event",
    description: "An engaging discussion on AI",
    location: "Auditorium A",
  },
  {
    id: "3",
    title: "Assignment Submission Deadline",
    date: "2024-02-18",
    time: "23:59",
    type: "deadline",
    description: "Database Management Systems assignment",
  },
  {
    id: "4",
    title: "Annual Coding Competition",
    date: "2024-02-20",
    time: "09:00",
    type: "club-event",
    description: "24-hour hackathon",
    location: "Computer Lab 1",
  },
  {
    id: "5",
    title: "Faculty Meeting",
    date: "2024-02-22",
    time: "15:00",
    type: "meeting",
    description: "Monthly faculty meeting",
    location: "Conference Room",
  },
  {
    id: "6",
    title: "Sports Day",
    date: "2024-02-25",
    time: "08:00",
    type: "club-event",
    description: "Inter-department sports competition",
    location: "Sports Ground",
  },
  {
    id: "7",
    title: "End Semester Examination",
    date: "2024-03-10",
    time: "09:00",
    type: "exam",
    description: "End semester examination period begins",
    location: "Various Halls",
  },
  {
    id: "8",
    title: "Spring Break",
    date: "2024-03-15",
    time: "00:00",
    type: "holiday",
    description: "University closed for spring break",
  },
]
