import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { TaskStatus, Priority } from '@prisma/client'

// GET /api/tasks/[id] - Get a single task
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const task = await db.task.findUnique({
      where: { id },
      include: {
        assignee: true,
        project: true,
        comments: {
          include: {
            author: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    })

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    return NextResponse.json({ data: task })
  } catch (error) {
    console.error('Error fetching task:', error)
    return NextResponse.json(
      { error: 'Failed to fetch task' },
      { status: 500 }
    )
  }
}

// PATCH /api/tasks/[id] - Update a task
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const {
      title,
      description,
      status,
      priority,
      assigneeId,
      dueDate,
      order,
      userId,
    } = body

    const task = await db.task.update({
      where: { id },
      data: {
        title,
        description,
        status: status as TaskStatus,
        priority: priority as Priority,
        assigneeId,
        dueDate: dueDate ? new Date(dueDate) : null,
        order,
      },
      include: {
        assignee: true,
        project: true,
      },
    })

    // Create activity
    const action = status === 'DONE' ? 'completed' : 'updated'
    await db.activity.create({
      data: {
        projectId: task.projectId,
        userId: userId || 'system',
        action,
        entityType: 'task',
        entityId: id,
        metadata: { title: task.title },
      },
    })

    return NextResponse.json({ data: task })
  } catch (error) {
    console.error('Error updating task:', error)
    return NextResponse.json(
      { error: 'Failed to update task' },
      { status: 500 }
    )
  }
}

// DELETE /api/tasks/[id] - Delete a task
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Get task to find projectId for activity
    const task = await db.task.findUnique({
      where: { id },
      select: { projectId: true, title: true },
    })

    await db.task.delete({
      where: { id },
    })

    // Create activity
    if (task) {
      await db.activity.create({
        data: {
          projectId: task.projectId,
          userId: 'system',
          action: 'deleted',
          entityType: 'task',
          entityId: id,
          metadata: { title: task.title },
        },
      })
    }

    return NextResponse.json({ data: { id } })
  } catch (error) {
    console.error('Error deleting task:', error)
    return NextResponse.json(
      { error: 'Failed to delete task' },
      { status: 500 }
    )
  }
}
