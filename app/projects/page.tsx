'use client'

import { useState, useMemo } from 'react'
import { mockProjects, mockBrands, ProjectStatus } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import { ProjectCard } from '@/components/ProjectCard'
import { getBrandById } from '@/lib/mock-data'

export default function ProjectsPage() {
  const [selectedBrand, setSelectedBrand] = useState<string>('All')
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | 'All'>('All')
  const [showNewProjectModal, setShowNewProjectModal] = useState(false)

  const brandOptions = ['All', ...mockBrands.map((b) => b.id)]
  const statusOptions: (ProjectStatus | 'All')[] = ['All', 'active', 'completed', 'draft']

  const filtered = useMemo(() => {
    return mockProjects.filter((project) => {
      const matchesBrand = selectedBrand === 'All' || project.brandId === selectedBrand
      const matchesStatus = selectedStatus === 'All' || project.status === selectedStatus
      return matchesBrand && matchesStatus
    })
  }, [selectedBrand, selectedStatus])

  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle="Track brand strategies and signal monitoring initiatives"
        action={{
          label: 'New Project',
          onClick: () => setShowNewProjectModal(true),
        }}
      />

      {/* Filters */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Brand</label>
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="w-full px-4 py-2 bg-[#111111] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]"
          >
            {brandOptions.map((option) => (
              <option key={option} value={option}>
                {option === 'All' ? 'All Brands' : getBrandById(option)?.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as ProjectStatus | 'All')}
            className="w-full px-4 py-2 bg-[#111111] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            brand={getBrandById(project.brandId)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No projects match your filters</p>
        </div>
      )}

      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#111111] border border-[#222222] rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-white mb-6">New Project</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-white mb-2">Project Title</label>
                <input
                  type="text"
                  placeholder="e.g., Summer Campaign 2026"
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-white mb-2">Brand</label>
                <select className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white focus:outline-none focus:border-[#E8FF00]">
                  {mockBrands.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-white mb-2">Description</label>
                <textarea
                  placeholder="Project overview..."
                  rows={3}
                  className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="flex-1 px-4 py-2 bg-[#E8FF00] text-black font-bold rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Create
              </button>
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="flex-1 px-4 py-2 bg-[#0a0a0a] text-white border border-[#222222] font-bold rounded-lg hover:border-[#333333] transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
