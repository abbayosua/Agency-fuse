# AgencyFuse - Project Plan

> **Where agency teams come together.** A real-time collaboration hub for modern agencies.

---

## 🏛️ The 5 Pillars of AgencyFuse

These are the core foundations that make AgencyFuse unique and powerful:

```
┌─────────────────────────────────────────────────────────────┐
│                    THE 5 PILLARS                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1️⃣  REAL-TIME COLLABORATION                                │
│      • Live sync - no refresh needed                         │
│      • See teammates' cursors/activity                       │
│      • Presence indicators (who's online)                    │
│                                                              │
│  2️⃣  VISUAL KANBAN BOARD                                    │
│      • Drag & drop tasks                                     │
│      • Multiple status columns                               │
│      • Priority & assignee at a glance                       │
│                                                              │
│  3️⃣  ACTIVITY-DRIVEN WORKFLOW                               │
│      • Live activity feed                                    │
│      • Comment threads with @mentions                        │
│      • Full change history                                   │
│                                                              │
│  4️⃣  AGENCY-CENTRIC DESIGN                                  │
│      • Project-based organization                            │
│      • Team workload overview                                │
│      • Client timeline tracking                              │
│                                                              │
│  5️⃣  PRODUCTION-READY ARCHITECTURE                          │
│      • Atomic Design methodology                             │
│      • Supabase backend (Vercel-compatible)                  │
│      • Scalable codebase                                     │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Key Architectural Decisions

### 1. Atomic Design Methodology
A component hierarchy that promotes reusability and consistency:

```
src/components/
├── atoms/           # Basic building blocks
│   ├── Badge/
│   ├── Avatar/
│   ├── Icon/
│   └── StatusBadge/
│
├── molecules/       # Combinations of atoms
│   ├── SearchInput/
│   ├── UserAvatar/
│   ├── TaskCard/
│   ├── ProjectCard/
│   └── NotificationItem/
│
├── organisms/       # Complex UI sections
│   ├── TaskBoard/
│   ├── ProjectList/
│   ├── TeamMembers/
│   ├── ActivityFeed/
│   └── CommentSection/
│
├── templates/       # Page layouts
│   ├── DashboardLayout/
│   └── ProjectLayout/
│
└── pages/           # Actual pages (Next.js app router)
```

### 2. Supabase-First Architecture

Built on Supabase from day one for seamless Vercel deployment:

| Feature | Technology | Notes |
|---------|------------|-------|
| **Database** | Supabase PostgreSQL | Production-ready, scalable |
| **Real-time** | Supabase Realtime | Built-in WebSocket support |
| **Authentication** | Supabase Auth | Email, OAuth providers |
| **File Storage** | Supabase Storage | Task attachments |
| **Edge Functions** | Supabase Functions | Server-side logic (optional) |

**Architecture Benefits:**
```
┌─────────────────────────────────────────────────────────────┐
│              SUPABASE ARCHITECTURE                           │
├─────────────────────────────────────────────────────────────┤
│  ✅ Vercel-compatible (serverless-friendly)                  │
│  ✅ No separate WebSocket server needed                      │
│  ✅ Built-in authentication with RLS                         │
│  ✅ Real-time subscriptions out of the box                   │
│  ✅ PostgreSQL with full ACID compliance                     │
│  ✅ Auto-generated APIs                                      │
│  ✅ Dashboard for database management                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Database** | Supabase PostgreSQL |
| **ORM** | Prisma (with Supabase connection) |
| **Auth** | Supabase Auth |
| **Real-time** | Supabase Realtime Subscriptions |
| **State** | Zustand (client) + TanStack Query (server) |
| **Drag & Drop** | @dnd-kit |

---

## 🏗️ Feature Plan

### Phase 1: Foundation (MVP)

#### **1.1 Project Management**
| Feature | Components (Atomic) | Priority |
|---------|---------------------|----------|
| Project List | `ProjectCard` (M), `ProjectList` (O) | High |
| Project Create/Edit | `ProjectForm` (O), `Modal` (O) | High |
| Project Status | `StatusBadge` (A), `StatusSelect` (M) | High |
| Project Detail View | `ProjectHeader` (O), `ProjectStats` (M) | High |

#### **1.2 Task Management (Kanban)**
| Feature | Components (Atomic) | Priority |
|---------|---------------------|----------|
| Kanban Board | `TaskCard` (M), `TaskColumn` (O), `TaskBoard` (O) | High |
| Task Create/Edit | `TaskForm` (O), `PrioritySelect` (M) | High |
| Drag & Drop | `DraggableCard` (M), `DropZone` (M) | High |
| Task Filters | `FilterBar` (O), `FilterChip` (A) | Medium |

#### **1.3 Team & Users**
| Feature | Components (Atomic) | Priority |
|---------|---------------------|----------|
| Team List | `UserAvatar` (M), `TeamList` (O) | High |
| User Assignment | `AssigneeSelect` (M), `UserPicker` (O) | High |
| Online Presence | `PresenceIndicator` (A), `OnlineUsers` (M) | High |

#### **1.4 Real-Time Collaboration**
| Feature | Implementation | Priority |
|---------|----------------|----------|
| Live Task Updates | Supabase Realtime subscriptions | Critical |
| Presence System | Supabase Presence | High |
| Activity Feed | Real-time event stream | High |

#### **1.5 Comments & Activity**
| Feature | Components (Atomic) | Priority |
|---------|---------------------|----------|
| Comment Thread | `CommentInput` (M), `CommentItem` (M), `CommentSection` (O) | High |
| @ Mentions | `MentionInput` (M), `MentionList` (M) | High |
| Activity Log | `ActivityItem` (M), `ActivityFeed` (O) | High |

#### **1.6 Dashboard**
| Feature | Components (Atomic) | Priority |
|---------|---------------------|----------|
| Stats Overview | `StatCard` (M), `StatsGrid` (O) | High |
| Recent Activity | `ActivityList` (O) | Medium |
| My Tasks | `TaskList` (O) | Medium |

---

### Phase 2: Enhancement

| Feature | Description |
|---------|-------------|
| 📁 File Attachments | Upload files to tasks via Supabase Storage |
| 📊 Analytics Charts | Project progress visualization |
| 🔔 Push Notifications | Browser notifications |
| 🎨 Project Themes | Color-coded projects |
| ⌨️ Keyboard Shortcuts | Power user features |

---

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (dashboard)/              # Dashboard layout group
│   │   ├── page.tsx              # Dashboard home
│   │   ├── projects/
│   │   │   ├── page.tsx          # Project list
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Project detail
│   │   └── tasks/
│   │       └── page.tsx          # All tasks view
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/                       # shadcn/ui components (atoms)
│   ├── atoms/                    # Custom atoms
│   ├── molecules/                # Molecule components
│   ├── organisms/                # Organism components
│   └── templates/                # Template layouts
│
├── lib/
│   ├── supabase/                 # Supabase clients
│   │   ├── client.ts             # Browser client
│   │   └── server.ts             # Server client
│   ├── repository/               # Repository pattern
│   │   ├── project.repo.ts
│   │   ├── task.repo.ts
│   │   ├── user.repo.ts
│   │   └── comment.repo.ts
│   └── utils/
│
├── hooks/                        # Custom React hooks
│   ├── use-projects.ts
│   ├── use-tasks.ts
│   └── use-realtime.ts
│
├── stores/                       # Zustand stores
│   ├── project.store.ts
│   ├── task.store.ts
│   └── ui.store.ts
│
├── types/                        # TypeScript types
│   ├── project.types.ts
│   ├── task.types.ts
│   └── user.types.ts
│
└── api/                          # API routes
    ├── projects/
    ├── tasks/
    ├── users/
    └── comments/
```

---

## 🗄️ Database Schema (Supabase PostgreSQL)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  avatarUrl     String?
  role          Role      @default(MEMBER)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  projects      ProjectMember[]
  tasks         Task[]
  comments      Comment[]
  activities    Activity[]
  
  @@map("users")
}

model Project {
  id            String    @id @default(cuid())
  name          String
  description   String?
  status        ProjectStatus @default(PLANNING)
  color         String?
  startDate     DateTime?
  endDate       DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  members       ProjectMember[]
  tasks         Task[]
  activities    Activity[]
  
  @@map("projects")
}

model ProjectMember {
  id          String    @id @default(cuid())
  projectId   String
  userId      String
  role        ProjectRole @default(MEMBER)
  joinedAt    DateTime  @default(now())
  
  project     Project   @relation(fields: [projectId], references: [id], onDelete: Cascade)
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@unique([projectId, userId])
  @@map("project_members")
}

model Task {
  id            String    @id @default(cuid())
  projectId     String
  assigneeId    String?
  title         String
  description   String?
  status        TaskStatus @default(TODO)
  priority      Priority  @default(MEDIUM)
  dueDate       DateTime?
  order         Int       @default(0)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  project       Project   @relation(fields: [projectId], references: [id], onDelete: Cascade)
  assignee      User?     @relation(fields: [assigneeId], references: [id], onDelete: SetNull)
  comments      Comment[]
  
  @@map("tasks")
}

model Comment {
  id            String    @id @default(cuid())
  taskId        String
  authorId      String
  content       String
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  task          Task      @relation(fields: [taskId], references: [id], onDelete: Cascade)
  author        User      @relation(fields: [authorId], references: [id], onDelete: Cascade)
  
  @@map("comments")
}

model Activity {
  id            String    @id @default(cuid())
  projectId     String
  userId        String
  action        String
  entityType    String
  entityId      String
  metadata      Json?
  createdAt     DateTime  @default(now())
  
  project       Project   @relation(fields: [projectId], references: [id], onDelete: Cascade)
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("activities")
}

enum Role {
  ADMIN
  MANAGER
  MEMBER
}

enum ProjectRole {
  OWNER
  MEMBER
}

enum ProjectStatus {
  PLANNING
  IN_PROGRESS
  ON_HOLD
  COMPLETED
  ARCHIVED
}

enum TaskStatus {
  TODO
  IN_PROGRESS
  IN_REVIEW
  DONE
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
}
```

---

## 🚀 Development Phases

| Phase | Tasks | Est. Components |
|-------|-------|-----------------|
| **Phase 1.1** | Supabase Setup + Database Schema | Prisma, Supabase clients |
| **Phase 1.2** | Atoms + Molecules | ~15 components |
| **Phase 1.3** | Project Management | Organisms, Pages |
| **Phase 1.4** | Task Board (Kanban) | Drag & Drop |
| **Phase 1.5** | Real-Time Subscriptions | Supabase Realtime |
| **Phase 1.6** | Comments + Activity | Organisms |
| **Phase 1.7** | Dashboard + Polish | Templates, Stats |

---

## ✅ Summary

| Aspect | Decision |
|--------|----------|
| **Component Architecture** | Atomic Design (Atoms → Molecules → Organisms → Templates) |
| **Database** | Supabase PostgreSQL (Prisma ORM) |
| **Real-Time** | Supabase Realtime Subscriptions |
| **Authentication** | Supabase Auth |
| **File Storage** | Supabase Storage |
| **Deployment** | Vercel-ready (serverless) |

---

## 🔑 Key Features (Unique Selling Points)

### 1. **Real-Time Collaboration Hub**
- Live sync across all team members
- Presence indicators showing who's online
- Instant updates without page refresh

### 2. **Visual Kanban Task Board**
- Drag-and-drop task management
- Multiple views: Board, List, Calendar
- Smart filtering and search

### 3. **Activity-Driven Workflow**
- Comprehensive activity feed
- Comment threads with @mentions
- Change history and audit trail

### 4. **Agency-Focused Design**
- Project-based organization
- Client/project timeline tracking
- Team workload visualization

### 5. **Production-Ready Architecture**
- Atomic Design for scalability
- Supabase backend (Vercel-compatible)
- Modern tech stack (Next.js 16, TypeScript)
