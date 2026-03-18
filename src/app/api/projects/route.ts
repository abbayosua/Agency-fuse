import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ProjectStatus } from '@prisma/client'

// GET /api/projects - Get all projects
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') as ProjectStatus | null

    const projects = await db.project.findMany({
      where: status ? { status } : undefined,
      include: {
        members: {
          include: {
            user: true,
          },
        },
        _count: {
          select: {
            tasks: true,
            members: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Get task stats for each project
    const projectsWithStats = await Promise.all(
      projects.map(async (project) => {
        const taskStats = await db.task.aggregate({
          where: { projectId: project.id },
          _count: true,
        })

        const completedTasks = await db.task.count({
          where: {
            projectId: project.id,
            status: 'DONE',
          },
        })

        return {
          ...project,
          taskStats: {
            total: taskStats._count,
            completed: completedTasks,
          },
        }
      })
    )

    return NextResponse.json({ data: projectsWithStats })
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create a new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, color, startDate, endDate, userId } = body

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    const project = await db.project.create({
      data: {
        name,
        description,
        color,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        members: userId
          ? {
              create: {
                userId,
                role: 'OWNER',
              },
            }
          : undefined,
      },
      include: {
        members: {
          include: {
            user: true,
          },
        },
      },
    })

    // Create activity
    await db.activity.create({
      data: {
        projectId: project.id,
        userId: userId || 'system',
        action: 'created',
        entityType: 'project',
        entityId: project.id,
        metadata: { name: project.name },
      },
    })

    return NextResponse.json({ data: project })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    )
  }
}
