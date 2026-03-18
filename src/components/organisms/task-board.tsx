'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TaskCard } from '@/components/molecules'
import { TaskWithAssignee, TaskStatus } from '@/types'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { ScrollArea } from '@/components/ui/scroll-area'

interface TaskBoardProps {
  tasks: TaskWithAssignee[]
  onTaskClick?: (task: TaskWithAssignee) => void
  onDragEnd?: (taskId: string, newStatus: TaskStatus) => void
}

const columns: { status: TaskStatus; title: string }[] = [
  { status: 'TODO', title: 'To Do' },
  { status: 'IN_PROGRESS', title: 'In Progress' },
  { status: 'IN_REVIEW', title: 'In Review' },
  { status: 'DONE', title: 'Done' },
]

export function TaskBoard({ tasks, onTaskClick, onDragEnd }: TaskBoardProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) return

    const taskId = active.id as string
    const newStatus = over.id as TaskStatus

    // Find the task's current status
    const task = tasks.find((t) => t.id === taskId)
    if (task && task.status !== newStatus) {
      onDragEnd?.(taskId, newStatus)
    }
  }

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks
      .filter((task) => task.status === status)
      .sort((a, b) => a.order - b.order)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
        {columns.map((column) => (
          <Card key={column.status} className="flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {column.title}
                </CardTitle>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {getTasksByStatus(column.status).length}
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-3 pt-0">
              <SortableContext
                items={getTasksByStatus(column.status).map((t) => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <ScrollArea className="h-[calc(100vh-320px)] pr-2">
                  <div
                    className="space-y-2"
                    id={column.status}
                    onDragOver={(e) => e.preventDefault()}
                  >
                    {getTasksByStatus(column.status).map((task) => (
                      <div key={task.id} id={task.id}>
                        <TaskCard
                          task={task}
                          onClick={() => onTaskClick?.(task)}
                        />
                      </div>
                    ))}
                    {getTasksByStatus(column.status).length === 0 && (
                      <div className="text-center py-8 text-sm text-muted-foreground">
                        No tasks
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </SortableContext>
            </CardContent>
          </Card>
        ))}
      </div>
    </DndContext>
  )
}
