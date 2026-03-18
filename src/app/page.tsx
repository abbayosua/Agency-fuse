'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/templates'
import { StatCard, ProjectCard } from '@/components/molecules'
import { ActivityFeed } from '@/components/organisms'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  Users,
  Plus,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'
import { ProjectWithMembers, ActivityWithUser } from '@/types'

interface DashboardStats {
  totalProjects: number
  activeProjects: number
  totalTasks: number
  completedTasks: number
  teamMembers: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    activeProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    teamMembers: 0,
  })
  const [recentProjects, setRecentProjects] = useState<
    (ProjectWithMembers & { taskStats?: { total: number; completed: number } })[]
  >([])
  const [activities, setActivities] = useState<ActivityWithUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        // Fetch projects
        const projectsRes = await fetch('/api/projects')
        const projectsData = await projectsRes.json()

        // Fetch activities
        const activitiesRes = await fetch('/api/activities?limit=5')
        const activitiesData = await activitiesRes.json()

        // Fetch users for team count
        const usersRes = await fetch('/api/users')
        const usersData = await usersRes.json()

        if (projectsData.data) {
          const projects = projectsData.data
          const activeProjects = projects.filter(
            (p: { status: string }) => p.status === 'IN_PROGRESS'
          )
          const totalTasks = projects.reduce(
            (acc: number, p: { taskStats?: { total: number } }) =>
              acc + (p.taskStats?.total || 0),
            0
          )
          const completedTasks = projects.reduce(
            (acc: number, p: { taskStats?: { completed: number } }) =>
              acc + (p.taskStats?.completed || 0),
            0
          )

          setStats({
            totalProjects: projects.length,
            activeProjects: activeProjects.length,
            totalTasks,
            completedTasks,
            teamMembers: usersData.data?.length || 0,
          })

          setRecentProjects(projects.slice(0, 3))
        }

        if (activitiesData.data) {
          setActivities(activitiesData.data)
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const handleSeedData = async () => {
    try {
      await fetch('/api/seed', { method: 'POST' })
      window.location.reload()
    } catch (error) {
      console.error('Error seeding data:', error)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome to AgencyFuse! Here&apos;s your project overview.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSeedData}>
              Seed Demo Data
            </Button>
            <Button asChild>
              <Link href="/projects">
                <Plus className="h-4 w-4 mr-2" />
                New Project
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Projects"
            value={stats.totalProjects}
            icon={FolderKanban}
          />
          <StatCard
            title="Active Projects"
            value={stats.activeProjects}
            icon={Clock}
          />
          <StatCard
            title="Tasks Progress"
            value={`${stats.completedTasks}/${stats.totalTasks}`}
            icon={CheckCircle2}
            description="tasks completed"
          />
          <StatCard
            title="Team Members"
            value={stats.teamMembers}
            icon={Users}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Projects */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Recent Projects</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/projects">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>

            {loading ? (
              <div className="grid gap-4 md:grid-cols-2">
                {[1, 2].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted rounded w-1/2 mb-2" />
                      <div className="h-3 bg-muted rounded w-3/4" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : recentProjects.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {recentProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    taskCount={project.taskStats?.total || 0}
                    completedTasks={project.taskStats?.completed || 0}
                    onClick={() => (window.location.href = `/projects/${project.id}`)}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-8 text-center">
                  <FolderKanban className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No projects yet</p>
                  <Button className="mt-4" asChild>
                    <Link href="/projects">
                      Create your first project
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Activity Feed */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
            {loading ? (
              <Card>
                <CardContent className="py-8">
                  <div className="animate-pulse space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-3">
                        <div className="h-8 w-8 rounded-full bg-muted" />
                        <div className="flex-1">
                          <div className="h-3 bg-muted rounded w-3/4 mb-1" />
                          <div className="h-2 bg-muted rounded w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <ActivityFeed activities={activities} maxHeight="400px" />
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
