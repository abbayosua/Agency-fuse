'use client'

import { ProjectCard } from '@/components/molecules'
import { ProjectWithMembers } from '@/types'

interface ProjectListProps {
  projects: (ProjectWithMembers & {
    _count?: { tasks: number; members: number }
    taskStats?: { total: number; completed: number }
  })[]
  onProjectClick?: (project: ProjectWithMembers) => void
}

export function ProjectList({ projects, onProjectClick }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No projects yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          Create your first project to get started
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onClick={() => onProjectClick?.(project)}
          taskCount={project.taskStats?.total ?? project._count?.tasks ?? 0}
          completedTasks={project.taskStats?.completed ?? 0}
        />
      ))}
    </div>
  )
}
