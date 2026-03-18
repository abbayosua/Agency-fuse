'use client'

import { Badge } from '@/components/ui/badge'
import { ProjectStatus, TaskStatus } from '@/types'
import { cva, type VariantProps } from 'class-variance-authority'

const statusVariants = cva('', {
  variants: {
    status: {
      // Project statuses
      PLANNING: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
      IN_PROGRESS: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
      ON_HOLD: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
      COMPLETED: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
      ARCHIVED: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',
      // Task statuses
      TODO: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
      IN_REVIEW: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
      DONE: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    },
  },
})

const statusLabels: Record<ProjectStatus | TaskStatus, string> = {
  PLANNING: 'Planning',
  IN_PROGRESS: 'In Progress',
  ON_HOLD: 'On Hold',
  COMPLETED: 'Completed',
  ARCHIVED: 'Archived',
  TODO: 'To Do',
  IN_REVIEW: 'In Review',
  DONE: 'Done',
}

interface StatusBadgeProps extends VariantProps<typeof statusVariants> {
  status: ProjectStatus | TaskStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={statusVariants({ status, className })}
    >
      {statusLabels[status]}
    </Badge>
  )
}
