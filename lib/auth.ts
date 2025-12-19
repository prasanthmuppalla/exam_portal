export type UserRole = "student" | "admin" | "seating-manager" | "club-coordinator"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  studentId?: string
  department?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

// Mock authentication functions
export function login(email: string, password: string): User | null {
  // Mock users
  const users: Record<string, User> = {
    "student@university.edu": {
      id: "1",
      email: "student@university.edu",
      name: "Alex Johnson",
      role: "student",
      studentId: "STU2024001",
      department: "Computer Science",
    },
    "admin@university.edu": {
      id: "2",
      email: "admin@university.edu",
      name: "Dr. Sarah Williams",
      role: "admin",
      department: "Administration",
    },
    "seating@university.edu": {
      id: "3",
      email: "seating@university.edu",
      name: "Mark Thompson",
      role: "seating-manager",
      department: "Examination Cell",
    },
    "club@university.edu": {
      id: "4",
      email: "club@university.edu",
      name: "Emily Chen",
      role: "club-coordinator",
      department: "Student Affairs",
    },
  }

  // Simple mock validation (password: "password123" for all)
  if (users[email] && password === "password123") {
    return users[email]
  }

  return null
}

export function register(email: string, password: string, name: string, role: UserRole): User {
  return {
    id: Math.random().toString(36).substring(7),
    email,
    name,
    role,
    studentId: role === "student" ? `STU${Date.now()}` : undefined,
    department: "General",
  }
}

export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
    window.location.href = "/login"
  }
}

export function clearAllSessions(): void {
  if (typeof window !== "undefined") {
    localStorage.clear()
    sessionStorage.clear()
  }
}

export function getCurrentUser(): User | null {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      return JSON.parse(userStr)
    }
  }
  return null
}

export function setCurrentUser(user: User): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(user))
  }
}

export function clearCurrentUser(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
  }
}
