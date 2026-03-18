import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/comments - Get comments for a task
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const taskId = searchParams.get('taskId')

    if (!taskId) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      )
    }

    const comments = await db.comment.findMany({
      where: { taskId },
      include: {
        author: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ data: comments })
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    )
  }
}

// POST /api/comments - Create a new comment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { taskId, authorId, content } = body

    if (!taskId || !authorId || !content) {
      return NextResponse.json(
        { error: 'Task ID, author ID, and content are required' },
        { status: 400 }
      )
    }

    const comment = await db.comment.create({
      data: {
        taskId,
        authorId,
        content,
      },
      include: {
        author: true,
      },
    })

    // Get task to find projectId for activity
    const task = await db.task.findUnique({
      where: { id: taskId },
      select: { projectId: true, title: true },
    })

    // Create activity
    if (task) {
      await db.activity.create({
        data: {
          projectId: task.projectId,
          userId: authorId,
          action: 'commented',
          entityType: 'task',
          entityId: taskId,
          metadata: { title: task.title, comment: content.substring(0, 50) },
        },
      })
    }

    return NextResponse.json({ data: comment })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    )
  }
}
