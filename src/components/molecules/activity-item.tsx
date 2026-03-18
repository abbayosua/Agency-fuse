'use client'

import { UserAvatar } from './user-avatar'
import { ActivityWithUser } from '@/types'
import { formatDistanceToNow } from 'date-fns'

interface ActivityItemProps {
  activity: ActivityWithUser
}

const actionLabels: Record<string, string> = {
  created: 'created',
  updated: 'updated',
  deleted: 'deleted',
  completed: 'completed',
  assigned: 'assigned to',
  commented: 'commented on',
}

const entityLabels: Record<string, string> = {
  project: 'project',
  task: 'task',
  comment: 'comment',
}

export function ActivityItem({ activity }: ActivityItemProps) {
  const action = actionLabels[activity.action] || activity.action
  const entity = entityLabels[activity.entityType] || activity.entityType

  const getEntityName = () => {
    if (activity.metadata && typeof activity.metadata === 'object') {
      const metadata = activity.metadata as Record<string, unknown>
      if (metadata.name) return metadata.name
      if (metadata.title) return metadata.title
    }
    return 'unknown'
  }

  return (
    <div className="flex items-start gap-3 py-3">
      <UserAvatar
        name={activity.user.name}
        email={activity.user.email}
        avatarUrl={activity.user.avatarUrl}
        size="sm"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium">{activity.user.name || 'User'}</span>{' '}
          <span className="text-muted-foreground">{action}</span>{' '}
          <span className="font-medium">{getEntityName()}</span>{' '}
          <span className="text-muted-foreground">{entity}</span>
        </p>
        <p className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
        </p>
      </div>
    </div>
  )
}
