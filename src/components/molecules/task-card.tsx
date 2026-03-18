'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusBadge, PriorityBadge } from '@/components/atoms'
import { UserAvatar } from './user-avatar'
import { TaskWithAssignee } from '@/types'
import { Calendar, MessageSquare, GripVertical } from 'lucide-react'
import { format } from 'date-fns'

interface TaskCardProps {
  task: TaskWithAssignee
  onClick?: () => void
  isDragging?: boolean
}

export function TaskCard({ task, onClick, isDragging }: TaskCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-md ${
        isDragging ? 'rotate-2 shadow-lg' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          <GripVertical className="mt-1 h-4 w-4 flex-shrink-0 cursor-grab text-muted-foreground opacity-0 group-hover:opacity-100" />
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-medium leading-tight">{task.title}</h4>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
            </div>

            {task.description && (
              <p className="text-xs text-muted-foreground line-clamp-2">
                {task.description}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {task.assignee ? (
                  <UserAvatar
                    name={task.assignee.name}
                    email={task.assignee.email}
                    avatarUrl={task.assignee.avatarUrl}
                    size="sm"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">?</span>
                  </div>
                )}

                {task.dueDate && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{format(new Date(task.dueDate), 'MMM d')}</span>
                  </div>
                )}
              </div>

              {task.comments && task.comments.length > 0 && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MessageSquare className="h-3 w-3" />
                  <span>{task.comments.length}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
