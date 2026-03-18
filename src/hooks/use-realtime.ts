'use client'

import { useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { RealtimeChannel } from '@supabase/supabase-js'

interface UseRealtimeOptions {
  channel: string
  table: string
  onInsert?: (payload: unknown) => void
  onUpdate?: (payload: unknown) => void
  onDelete?: (payload: unknown) => void
  filter?: string
}

export function useRealtime({
  channel,
  table,
  onInsert,
  onUpdate,
  onDelete,
  filter,
}: UseRealtimeOptions) {
  const channelRef = useRef<RealtimeChannel | null>(null)

  useEffect(() => {
    const supabase = createClient()

    let channelConfig = supabase
      .channel(channel)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table,
          filter: filter,
        },
        (payload) => {
          const { eventType, new: newRecord, old: oldRecord } = payload

          switch (eventType) {
            case 'INSERT':
              onInsert?.(newRecord)
              break
            case 'UPDATE':
              onUpdate?.({ new: newRecord, old: oldRecord })
              break
            case 'DELETE':
              onDelete?.(oldRecord)
              break
          }
        }
      )

    channelRef.current = channelConfig.subscribe()

    return () => {
      if (channelRef.current) {
        channelRef.current.unsubscribe()
      }
    }
  }, [channel, table, filter, onInsert, onUpdate, onDelete])

  return channelRef
}

// Hook for subscribing to project tasks
export function useProjectTasksRealtime(
  projectId: string,
  onTaskChange: () => void
) {
  useRealtime({
    channel: `project-tasks-${projectId}`,
    table: 'tasks',
    filter: `projectId=eq.${projectId}`,
    onInsert: onTaskChange,
    onUpdate: onTaskChange,
    onDelete: onTaskChange,
  })
}

// Hook for subscribing to project activities
export function useProjectActivitiesRealtime(
  projectId: string,
  onActivityChange: () => void
) {
  useRealtime({
    channel: `project-activities-${projectId}`,
    table: 'activities',
    filter: `projectId=eq.${projectId}`,
    onInsert: onActivityChange,
  })
}

// Hook for subscribing to all projects
export function useProjectsRealtime(onChange: () => void) {
  useRealtime({
    channel: 'projects-changes',
    table: 'projects',
    onInsert: onChange,
    onUpdate: onChange,
    onDelete: onChange,
  })
}
