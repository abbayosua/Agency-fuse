import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// POST /api/seed - Seed demo data
export async function POST() {
  try {
    // Create demo users
    const users = await Promise.all([
      db.user.upsert({
        where: { email: 'john@agency.com' },
        update: {},
        create: {
          email: 'john@agency.com',
          name: 'John Smith',
          role: 'ADMIN',
          avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        },
      }),
      db.user.upsert({
        where: { email: 'sarah@agency.com' },
        update: {},
        create: {
          email: 'sarah@agency.com',
          name: 'Sarah Johnson',
          role: 'MANAGER',
          avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        },
      }),
      db.user.upsert({
        where: { email: 'mike@agency.com' },
        update: {},
        create: {
          email: 'mike@agency.com',
          name: 'Mike Chen',
          role: 'MEMBER',
          avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
        },
      }),
      db.user.upsert({
        where: { email: 'emma@agency.com' },
        update: {},
        create: {
          email: 'emma@agency.com',
          name: 'Emma Wilson',
          role: 'MEMBER',
          avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
        },
      }),
    ])

    // Create demo projects
    const projects = await Promise.all([
      db.project.upsert({
        where: { id: 'proj-1' },
        update: {},
        create: {
          id: 'proj-1',
          name: 'Website Redesign',
          description: 'Complete redesign of the company website with modern UI/UX',
          status: 'IN_PROGRESS',
          color: '#6366f1',
          startDate: new Date('2024-01-15'),
          endDate: new Date('2024-03-30'),
        },
      }),
      db.project.upsert({
        where: { id: 'proj-2' },
        update: {},
        create: {
          id: 'proj-2',
          name: 'Mobile App Development',
          description: 'Native mobile app for iOS and Android platforms',
          status: 'IN_PROGRESS',
          color: '#10b981',
          startDate: new Date('2024-02-01'),
          endDate: new Date('2024-05-15'),
        },
      }),
      db.project.upsert({
        where: { id: 'proj-3' },
        update: {},
        create: {
          id: 'proj-3',
          name: 'Marketing Campaign',
          description: 'Q1 marketing campaign for product launch',
          status: 'PLANNING',
          color: '#f59e0b',
          startDate: new Date('2024-03-01'),
          endDate: new Date('2024-03-31'),
        },
      }),
      db.project.upsert({
        where: { id: 'proj-4' },
        update: {},
        create: {
          id: 'proj-4',
          name: 'Brand Identity',
          description: 'New brand identity and guidelines',
          status: 'COMPLETED',
          color: '#ec4899',
          startDate: new Date('2023-11-01'),
          endDate: new Date('2024-01-15'),
        },
      }),
    ])

    // Add project members
    await Promise.all([
      db.projectMember.upsert({
        where: { projectId_userId: { projectId: 'proj-1', userId: users[0].id } },
        update: {},
        create: { projectId: 'proj-1', userId: users[0].id, role: 'OWNER' },
      }),
      db.projectMember.upsert({
        where: { projectId_userId: { projectId: 'proj-1', userId: users[1].id } },
        update: {},
        create: { projectId: 'proj-1', userId: users[1].id, role: 'MEMBER' },
      }),
      db.projectMember.upsert({
        where: { projectId_userId: { projectId: 'proj-2', userId: users[1].id } },
        update: {},
        create: { projectId: 'proj-2', userId: users[1].id, role: 'OWNER' },
      }),
      db.projectMember.upsert({
        where: { projectId_userId: { projectId: 'proj-2', userId: users[2].id } },
        update: {},
        create: { projectId: 'proj-2', userId: users[2].id, role: 'MEMBER' },
      }),
      db.projectMember.upsert({
        where: { projectId_userId: { projectId: 'proj-3', userId: users[0].id } },
        update: {},
        create: { projectId: 'proj-3', userId: users[0].id, role: 'OWNER' },
      }),
      db.projectMember.upsert({
        where: { projectId_userId: { projectId: 'proj-3', userId: users[3].id } },
        update: {},
        create: { projectId: 'proj-3', userId: users[3].id, role: 'MEMBER' },
      }),
    ])

    // Create demo tasks
    await Promise.all([
      // Project 1 tasks
      db.task.upsert({
        where: { id: 'task-1' },
        update: {},
        create: {
          id: 'task-1',
          projectId: 'proj-1',
          title: 'Design homepage mockup',
          description: 'Create wireframes and high-fidelity mockups for the new homepage',
          status: 'DONE',
          priority: 'HIGH',
          assigneeId: users[1].id,
          order: 1,
        },
      }),
      db.task.upsert({
        where: { id: 'task-2' },
        update: {},
        create: {
          id: 'task-2',
          projectId: 'proj-1',
          title: 'Implement responsive navigation',
          description: 'Build the new responsive navigation component',
          status: 'IN_PROGRESS',
          priority: 'HIGH',
          assigneeId: users[2].id,
          order: 2,
        },
      }),
      db.task.upsert({
        where: { id: 'task-3' },
        update: {},
        create: {
          id: 'task-3',
          projectId: 'proj-1',
          title: 'Setup CMS integration',
          description: 'Integrate with content management system',
          status: 'TODO',
          priority: 'MEDIUM',
          assigneeId: users[0].id,
          order: 3,
        },
      }),
      db.task.upsert({
        where: { id: 'task-4' },
        update: {},
        create: {
          id: 'task-4',
          projectId: 'proj-1',
          title: 'Review SEO requirements',
          description: 'Ensure all pages meet SEO best practices',
          status: 'IN_REVIEW',
          priority: 'LOW',
          order: 4,
        },
      }),
      // Project 2 tasks
      db.task.upsert({
        where: { id: 'task-5' },
        update: {},
        create: {
          id: 'task-5',
          projectId: 'proj-2',
          title: 'Setup React Native project',
          description: 'Initialize the React Native project with proper configuration',
          status: 'DONE',
          priority: 'URGENT',
          assigneeId: users[2].id,
          order: 1,
        },
      }),
      db.task.upsert({
        where: { id: 'task-6' },
        update: {},
        create: {
          id: 'task-6',
          projectId: 'proj-2',
          title: 'Implement authentication flow',
          description: 'Build login, register, and password reset screens',
          status: 'IN_PROGRESS',
          priority: 'HIGH',
          assigneeId: users[2].id,
          order: 2,
        },
      }),
      db.task.upsert({
        where: { id: 'task-7' },
        update: {},
        create: {
          id: 'task-7',
          projectId: 'proj-2',
          title: 'Design onboarding screens',
          description: 'Create onboarding UI/UX designs',
          status: 'TODO',
          priority: 'MEDIUM',
          assigneeId: users[1].id,
          order: 3,
        },
      }),
      // Project 3 tasks
      db.task.upsert({
        where: { id: 'task-8' },
        update: {},
        create: {
          id: 'task-8',
          projectId: 'proj-3',
          title: 'Create content calendar',
          description: 'Plan social media content for the campaign',
          status: 'TODO',
          priority: 'HIGH',
          assigneeId: users[3].id,
          order: 1,
        },
      }),
      db.task.upsert({
        where: { id: 'task-9' },
        update: {},
        create: {
          id: 'task-9',
          projectId: 'proj-3',
          title: 'Design ad creatives',
          description: 'Create visual assets for digital advertising',
          status: 'TODO',
          priority: 'MEDIUM',
          assigneeId: users[1].id,
          order: 2,
        },
      }),
    ])

    // Create some activities
    await Promise.all([
      db.activity.create({
        data: {
          projectId: 'proj-1',
          userId: users[0].id,
          action: 'created',
          entityType: 'project',
          entityId: 'proj-1',
          metadata: { name: 'Website Redesign' },
        },
      }),
      db.activity.create({
        data: {
          projectId: 'proj-1',
          userId: users[1].id,
          action: 'completed',
          entityType: 'task',
          entityId: 'task-1',
          metadata: { title: 'Design homepage mockup' },
        },
      }),
      db.activity.create({
        data: {
          projectId: 'proj-2',
          userId: users[2].id,
          action: 'created',
          entityType: 'project',
          entityId: 'proj-2',
          metadata: { name: 'Mobile App Development' },
        },
      }),
    ])

    return NextResponse.json({
      message: 'Database seeded successfully',
      data: {
        users: users.length,
        projects: projects.length,
      },
    })
  } catch (error) {
    console.error('Error seeding database:', error)
    return NextResponse.json(
      { error: 'Failed to seed database' },
      { status: 500 }
    )
  }
}
