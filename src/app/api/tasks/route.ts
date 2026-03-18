import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { TaskStatus, Priority } from '@prisma/client'

// GET /api/tasks - Get all tasks or filter by project
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')
    const assigneeId = searchParams.get('assigneeId')
    const status = searchParams.get('status') as TaskStatus | null
    const priority = searchParams.get('priority') as Priority | null

    const tasks = await db.task.findMany({
      where: {
        projectId: projectId || undefined,
        assigneeId: assigneeId || undefined,
        status: status || undefined,
        priority: priority || undefined,
      },
      include: {
        assignee: true,
        project: {
          select: {
            id: true,
            name: true,
            color: true,
          },
        },
        _count: {
          select: {
            comments: true,
          },
        },
      },
      orderBy: {
        order: 'asc',
      },
    })

    return NextResponse.json({ data: tasks })
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tasks' },
      { status: 500 }
    )
  }
}

// POST /api/tasks - Create a new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      projectId,
      title,
      description,
      assigneeId,
      priority,
      dueDate,
      userId,
    } = body

    if (!projectId || !title) {
      return NextResponse.json(
        { error: 'Project ID and title are required' },
        { status: 400 }
      )
    }

    // Get the max order for tasks in this project
    const maxOrder = await db.task.aggregate({
      where: { projectId },
      _max: { order: true },
    })

    const task = await db.task.create({
      data: {
        projectId,
        title,
        description,
        assigneeId,
        priority: priority as Priority || 'MEDIUM',
        dueDate: dueDate ? new Date(dueDate) : undefined,
        order: (maxOrder._max.order || 0) + 1,
      },
      include: {
        assignee: true,
        project: true,
      },
    })

    // Create activity
    await db.activity.create({
      data: {
        projectId,
        userId: userId || 'system',
        action: 'created',
        entityType: 'task',
        entityId: task.id,
        metadata: { title: task.title },
      },
    })

    return NextResponse.json({ data: task })
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json(
      { error: 'Failed to create task' },
      { status: 500 }
    )
  }
}
