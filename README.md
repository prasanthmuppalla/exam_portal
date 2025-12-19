# Academic Portal - Integrated Examination Management System

A comprehensive, modern full-stack academic management system built with Next.js 16, React 19, TypeScript, and Tailwind CSS. This system provides role-based dashboards for managing academic schedules, examinations, hall tickets, syllabus support, seating allocation, and campus events.

## Features

### Authentication & Authorization
- Role-based authentication system with 4 user roles
- Mock authentication with localStorage session management
- Protected routes with automatic redirects
- Beautiful animated login and registration pages

### User Roles

#### Student
- View academic dashboard with CGPA and study statistics
- Access study materials and mind maps
- Generate and download hall tickets
- View club events and calendar
- Track upcoming exams and deadlines

#### Admin
- Complete system oversight and analytics
- Review and approve/reject club event proposals
- Manage seating allocations
- Access system-wide statistics and reports
- View all modules and manage users

#### Seating Manager
- Create and manage examination seating plans
- Visual room layout editor
- Randomized seat allocation algorithm
- Export seating charts as CSV
- Track seat availability and utilization

#### Club Coordinator
- Submit event proposals for approval
- Manage club events and activities
- View event calendar
- Track event attendance and budgets

## Core Modules

### 1. Dashboard
- Role-specific layouts and navigation
- Real-time statistics and analytics cards
- Quick actions based on user role
- Recent activity feed
- Animated transitions and loading states

### 2. Study Support & Mind Map
- Upload and manage study materials (PDF, videos, slides)
- Interactive mind map visualization of syllabus
- Search and filter materials by subject
- Auto-generated course structure visualization
- Download and view study resources

### 3. Club Events & Approval Workflow
- Create and submit event proposals
- Admin approval workflow (approve/reject)
- Event filtering by status and category
- Detailed event cards with metadata
- Event calendar integration
- Budget and attendance tracking

### 4. Hall Ticket Generation
- Form-based hall ticket creation
- Live preview with QR code
- Student photo integration
- Print-ready format
- Download as PDF functionality
- Auto-populated student details

### 5. Seating Allocation Module
- Visual seating chart editor
- Configure room dimensions (rows/columns)
- CSV student list import
- Randomized seat assignment algorithm
- Interactive seat hover with student details
- Export seating plan as CSV
- Color-coded seat status (occupied/empty/reserved)

### 6. Calendar & Events Manager
- Monthly calendar view with navigation
- Event type filtering (exams, club events, deadlines, meetings, holidays)
- Event indicators on calendar dates
- Upcoming events sidebar
- Detailed event view with dialogs
- Color-coded event categories
- Click-to-view date events

### 7. Analytics Dashboard
- System-wide statistics
- Student enrollment trends
- Event participation metrics
- Study material usage analytics
- Admin-only access

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19.2** - UI library with latest features
- **TypeScript** - Type safety and better DX
- **Tailwind CSS v4** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **shadcn/ui** - High-quality UI components
- **Lucide React** - Beautiful icon library

### Features
- Fully responsive design (mobile, tablet, desktop)
- Dark/Light mode with theme toggle
- Smooth page transitions and animations
- Skeleton loaders for better UX
- Toast notifications
- Dialog modals
- Dropdown menus
- Advanced form handling

## Design System

### Color Palette
- **Primary**: Purple/Blue gradient (Professional tech feel)
- **Secondary**: Dark neutrals for contrast
- **Accent**: Vibrant blues for interactive elements
- **Status Colors**: 
  - Red for exams/urgent
  - Blue for events
  - Green for success/holidays
  - Orange for deadlines
  - Purple for meetings

### Typography
- **Headings**: Geist Sans (Modern, clean)
- **Body**: Geist Sans with relaxed line-height
- **Code**: Geist Mono

### Animations
- Page transitions with Framer Motion
- Staggered card animations
- Hover effects on interactive elements
- Smooth sidebar collapse
- Modal entrance/exit animations
- Calendar date selection animations

## Project Structure

```
├── app/
│   ├── dashboard/
│   │   ├── analytics/
│   │   ├── calendar/
│   │   ├── events/
│   │   ├── hall-tickets/
│   │   ├── seating/
│   │   ├── settings/
│   │   ├── study/
│   │   └── page.tsx
│   ├── login/
│   ├── register/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/ (shadcn components)
│   ├── dashboard-layout.tsx
│   ├── event-card.tsx
│   ├── hall-ticket.tsx
│   ├── mind-map-view.tsx
│   ├── seating-chart.tsx
│   ├── stat-card.tsx
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── data/
│   └── mock-data.ts
├── hooks/
│   ├── use-auth.ts
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/
│   ├── auth.ts
│   └── utils.ts
└── README.md
```

## Getting Started

### Demo Accounts

Use these credentials to test different roles:

**Student Account**
- Email: `student@university.edu`
- Password: `password123`

**Admin Account**
- Email: `admin@university.edu`
- Password: `password123`

**Seating Manager Account**
- Email: `seating@university.edu`
- Password: `password123`

**Club Coordinator Account**
- Email: `club@university.edu`
- Password: `password123`

### Installation

This project is built with v0's Next.js runtime and runs entirely in the browser. No installation needed - just click "Publish" to deploy to Vercel!

For local development:
1. Download the project files
2. Run `npm install` or use the shadcn CLI
3. Start with `npm run dev`

## Key Features Implemented

### Authentication Flow
- Secure login/register with validation
- Role-based route protection
- Session persistence with localStorage
- Automatic redirect based on auth state

### Dashboard Experience
- Collapsible sidebar navigation
- Mobile-responsive menu
- Role-filtered navigation items
- User profile dropdown
- Theme switching

### Data Management
- Mock data stores for all modules
- CSV import/export functionality
- Form validation
- Real-time preview

### User Experience
- Smooth animations throughout
- Loading states and skeletons
- Error handling
- Toast notifications
- Responsive dialogs and modals
- Keyboard navigation support
- Accessibility features (ARIA labels, semantic HTML)

## Future Enhancements

- Backend integration with real database
- Email notifications for event approvals
- Advanced analytics with charts (Recharts)
- File upload for study materials
- Real-time collaboration features
- Mobile app version
- PDF generation for hall tickets
- Advanced seating algorithms (department-wise, exam-wise)
- Student performance tracking
- Attendance management
- Grade management system

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized with Next.js App Router
- Code splitting for faster loads
- Image optimization
- Lazy loading components
- Efficient state management

## License

Built with v0 by Vercel

---

**Note**: This is a frontend demonstration system with mock data. In production, integrate with a proper backend API, database, and authentication service for security and scalability.
