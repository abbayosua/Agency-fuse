'use client'

import { useEffect, useState, use } from 'react'
import { DashboardLayout } from '@/components/templates'
import { TaskBoard, ActivityFeed, CommentSection } from '@/components/organisms'
import { StatCard, UserAvatar } from '@/components/molecules'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ArrowLeft,
  Plus,
  Settings,
  Calendar,
  Users,
  CheckCircle2,
} from 'lucide-react'
import Link from 'next/link'
import { Project, TaskWithAssignee, ActivityWithUser, User, TaskStatus } from '@/types'
import { useProjectTasksRealtime, useProjectActivitiesRealtime } from '@/hooks'

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [project, setProject] = useState<
    (Project & {
      members: { user: User }[]
      tasks: TaskWithAssignee[]
      activities: ActivityWithUser[]
      taskStats?: { total: number; completed: number }
    }) | null
  >(null)
  const [loading, setLoading] = useState(true)
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [users, setUsers] = useState<User[]>([])

  // Form state
  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskPriority, setTaskPriority] = useState<string>('MEDIUM')
  const [taskAssignee, setTaskAssignee] = useState<string>('')

  useEffect(() => {
    fetchProject()
    fetchUsers()
  }, [id])

  // Real-time subscriptions
  useProjectTasksRealtime(id, fetchProject)
  useProjectActivitiesRealtime(id, fetchProject)

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${id}`)
      const data = await res.json()
      setProject(data.data)
    } catch (error) {
      console.error('Error fetching project:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users')
      const data = await res.json()
      setUsers(data.data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  const handleCreateTask = async () => {
    if (!taskTitle.trim()) return

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: id,
          title: taskTitle.trim(),
          description: taskDescription.trim(),
          priority: taskPriority,
          assigneeId: taskAssignee || undefined,
        }),
      })

      if (res.ok) {
        setIsCreateTaskOpen(false)
        resetTaskForm()
        fetchProject()
      }
    } catch (error) {
      console.error('Error creating task:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleTaskStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    try {
      await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      fetchProject()
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const resetTaskForm = () => {
    setTaskTitle('')
    setTaskDescription('')
    setTaskPriority('MEDIUM')
    setTaskAssignee('')
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-muted rounded" />
          <div className="h-4 w-32 bg-muted rounded" />
          <div className="h-96 bg-muted rounded-lg" />
        </div>
      </DashboardLayout>
    )
  }

  if (!project) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold">Project not found</h2>
          <Button asChild className="mt-4">
            <Link href="/projects">Back to Projects</Link>
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/projects">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div
                className="h-4 w-4 rounded-full"
                style={{ backgroundColor: project.color || '#6366f1' }}
              />
              <h1 className="text-2xl font-bold">{project.name}</h1>
              <Badge
                variant={project.status === 'IN_PROGRESS' ? 'default' : 'secondary'}
              >
                {project.status.replace('_', ' ')}
              </Badge>
            </div>
          </div>

          {project.description && (
            <p className="text-muted-foreground ml-12">{project.description}</p>
          )}
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard
            title="Total Tasks"
            value={project.taskStats?.total || project.tasks?.length || 0}
            icon={CheckCircle2}
          />
          <StatCard
            title="Completed"
            value={project.taskStats?.completed || 0}
            icon={CheckCircle2}
          />
          <StatCard
            title="Team Members"
            value={project.members?.length || 0}
            icon={Users}
          />
          <StatCard
            title="Due Date"
            value={
              project.endDate
                ? new Date(project.endDate).toLocaleDateString()
                : 'Not set'
            }
            icon={Calendar}
          />
        </div>

        {/* Team Members */}
        {project.members && project.members.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Team:</span>
            <div className="flex -space-x-2">
              {project.members.slice(0, 5).map((member) => (
                <UserAvatar
                  key={member.user.id}
                  name={member.user.name}
                  email={member.user.email}
                  avatarUrl={member.user.avatarUrl}
                  size="sm"
                  className="border-2 border-background"
                />
              ))}
              {project.members.length > 5 && (
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium border-2 border-background">
                  +{project.members.length - 5}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        <Tabs defaultValue="board" className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="board">Board</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <Dialog open={isCreateTaskOpen} onOpenChange={setIsCreateTaskOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Task</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="taskTitle">Task Title *</Label>
                    <Input
                      id="taskTitle"
                      placeholder="Enter task title"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="taskDescription">Description</Label>
                    <Textarea
                      id="taskDescription"
                      placeholder="Enter task description"
                      value={taskDescription}
                      onChange={(e) => setTaskDescription(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <Select value={taskPriority} onValueChange={setTaskPriority}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="LOW">Low</SelectItem>
                          <SelectItem value="MEDIUM">Medium</SelectItem>
                          <SelectItem value="HIGH">High</SelectItem>
                          <SelectItem value="URGENT">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Assignee</Label>
                      <Select value={taskAssignee} onValueChange={setTaskAssignee}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select assignee" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Unassigned</SelectItem>
                          {users.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.name || user.email}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setIsCreateTaskOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleCreateTask}
                      disabled={!taskTitle.trim() || isSubmitting}
                    >
                      Create Task
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <TabsContent value="board">
            {project.tasks && project.tasks.length > 0 ? (
              <TaskBoard
                tasks={project.tasks}
                onDragEnd={handleTaskStatusChange}
              />
            ) : (
              <div className="text-center py-12 border rounded-lg">
                <CheckCircle2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold">No tasks yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first task to start tracking progress
                </p>
                <Button onClick={() => setIsCreateTaskOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="activity">
            <ActivityFeed
              activities={project.activities || []}
              maxHeight="500px"
            />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
