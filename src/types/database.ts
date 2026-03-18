// Database types generated from Prisma schema

export type Role = 'ADMIN' | 'MANAGER' | 'MEMBER'
export type ProjectRole = 'OWNER' | 'MEMBER'
export type ProjectStatus = 'PLANNING' | 'IN_PROGRESS' | 'ON_HOLD' | 'COMPLETED' | 'ARCHIVED'
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export interface User {
  id: string
  email: string
  name: string | null
  avatarUrl: string | null
  role: Role
  createdAt: Date
  updatedAt: Date
}

export interface Project {
  id: string
  name: string
  description: string | null
  status: ProjectStatus
  color: string | null
  startDate: Date | null
  endDate: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface ProjectMember {
  id: string
  projectId: string
  userId: string
  role: ProjectRole
  joinedAt: Date
  project?: Project
  user?: User
}

export interface Task {
  id: string
  projectId: string
  assigneeId: string | null
  title: string
  description: string | null
  status: TaskStatus
  priority: Priority
  dueDate: Date | null
  order: number
  createdAt: Date
  updatedAt: Date
  project?: Project
  assignee?: User | null
  comments?: Comment[]
}

export interface Comment {
  id: string
  taskId: string
  authorId: string
  content: string
  createdAt: Date
  updatedAt: Date
  task?: Task
  author?: User
}

export interface Activity {
  id: string
  projectId: string
  userId: string
  action: string
  entityType: string
  entityId: string
  metadata: Record<string, unknown> | null
  createdAt: Date
  project?: Project
  user?: User
}

// Extended types with relations
export interface ProjectWithMembers extends Project {
  members: (ProjectMember & { user: User })[]
  _count?: {
    tasks: number
    members: number
  }
}

export interface TaskWithAssignee extends Task {
  assignee: User | null
  project: Project
  _count?: {
    comments: number
  }
}

export interface ActivityWithUser extends Activity {
  user: User
}

// API Response types
export interface ApiResponse<T> {
  data: T | null
  error: string | null
}

// Create/Update DTOs
export interface CreateProjectInput {
  name: string
  description?: string
  color?: string
  startDate?: Date
  endDate?: Date
}

export interface UpdateProjectInput {
  name?: string
  description?: string
  status?: ProjectStatus
  color?: string
  startDate?: Date
  endDate?: Date
}

export interface CreateTaskInput {
  projectId: string
  title: string
  description?: string
  assigneeId?: string
  priority?: Priority
  dueDate?: Date
}

export interface UpdateTaskInput {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: Priority
  assigneeId?: string | null
  dueDate?: Date | null
  order?: number
}

export interface CreateCommentInput {
  taskId: string
  content: string
}
