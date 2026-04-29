import Link from 'next/link'
import { Project, Brand } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  brand: Brand | undefined
}

export function ProjectCard({ project, brand }: ProjectCardProps) {
  const statusColors = {
    active: 'bg-emerald-900/40 text-emerald-300 border-emerald-700',
    completed: 'bg-zinc-800 text-zinc-400 border-zinc-700',
    draft: 'bg-yellow-900/40 text-yellow-300 border-yellow-700',
  }

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors cursor-pointer h-full">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-xs text-gray-500 font-light">{brand?.name || 'Unknown Brand'}</p>
            <h3 className="text-lg font-bold text-white mt-1">{project.title}</h3>
          </div>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColors[project.status]}`}>
            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
          </span>
        </div>

        <p className="text-sm text-gray-400 line-clamp-2 mb-4">{project.description}</p>

        <div className="space-y-3 pt-4 border-t border-[#222222]">
          <div className="flex justify-between text-xs">
            <span className="text-gray-600">Signals Tracked</span>
            <span className="text-white font-bold">{project.signalIds.length}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-600">Created</span>
            <span className="text-gray-400">{formatDate(project.createdAt)}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#222222]">
          <p className="text-xs text-[#E8FF00] font-light">View Project →</p>
        </div>
      </div>
    </Link>
  )
}
