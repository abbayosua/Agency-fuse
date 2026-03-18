'use client'

import { Badge } from '@/components/ui/badge'
import { Priority } from '@/types'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowDown, ArrowUp, Minus, AlertTriangle } from 'lucide-react'

const priorityVariants = cva('', {
  variants: {
    priority: {
      LOW: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
      MEDIUM: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
      HIGH: 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400',
      URGENT: 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400',
    },
  },
})

const priorityIcons: Record<Priority, React.ReactNode> = {
  LOW: <ArrowDown className="h-3 w-3" />,
  MEDIUM: <Minus className="h-3 w-3" />,
  HIGH: <ArrowUp className="h-3 w-3" />,
  URGENT: <AlertTriangle className="h-3 w-3" />,
}

const priorityLabels: Record<Priority, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent',
}

interface PriorityBadgeProps extends VariantProps<typeof priorityVariants> {
  priority: Priority
  showIcon?: boolean
  className?: string
}

export function PriorityBadge({
  priority,
  showIcon = true,
  className,
}: PriorityBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={`${priorityVariants({ priority, className })} gap-1`}
    >
      {showIcon && priorityIcons[priority]}
      {priorityLabels[priority]}
    </Badge>
  )
}
