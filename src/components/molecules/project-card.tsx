'use client'

import { Card, CardContent } from '@/components/ui/card'
import { StatusBadge } from '@/components/atoms'
import { ProjectWithMembers } from '@/types'
import { Calendar, Users, CheckCircle2 } from 'lucide-react'
import { format } from 'date-fns'

interface ProjectCardProps {
  project: ProjectWithMembers & { _count?: { tasks: number; members: number } }
  onClick?: () => void
  taskCount?: number
  completedTasks?: number
}

export function ProjectCard({
  project,
  onClick,
  taskCount = 0,
  completedTasks = 0,
}: ProjectCardProps) {
  const progress = taskCount > 0 ? (completedTasks / taskCount) * 100 : 0

  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-md group"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: project.color ?? '#6366f1' }}
              />
              <h3 className="font-semibold group-hover:text-primary transition-colors">
                {project.name}
              </h3>
            </div>
            {project.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {project.description}
              </p>
            )}
          </div>
          <StatusBadge status={project.status} />
        </div>

        <div className="mt-4 space-y-3">
          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {completedTasks}/{taskCount} tasks
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{project._count?.members ?? project.members?.length ?? 0}</span>
            </div>
          </div>

          {/* Dates */}
          {(project.startDate || project.endDate) && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>
                {project.startDate && format(new Date(project.startDate), 'MMM d')}
                {project.startDate && project.endDate && ' - '}
                {project.endDate && format(new Date(project.endDate), 'MMM d, yyyy')}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
