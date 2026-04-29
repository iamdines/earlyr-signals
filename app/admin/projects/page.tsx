'use client'

import { mockProjects, mockBrands, getBrandById } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import { formatDate } from '@/lib/utils'

export default function AdminProjectsPage() {
  return (
    <div>
      <PageHeader title="Manage Projects" subtitle="Admin view of all active and completed projects" />

      <div className="bg-[#111111] border border-[#222222] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-[#222222] bg-[#0a0a0a]">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Project</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Brand</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Status</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Signals</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Created</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222222]">
            {mockProjects.map((project) => {
              const brand = getBrandById(project.brandId)

              return (
                <tr key={project.id} className="hover:bg-[#1a1a1a] transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-white">{project.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-gray-400">{brand?.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      project.status === 'active' ? 'bg-emerald-900/40 text-emerald-300' :
                      project.status === 'completed' ? 'bg-zinc-800 text-zinc-400' :
                      'bg-yellow-900/40 text-yellow-300'
                    }`}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-white">{project.signalIds.length}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-gray-600">{formatDate(project.createdAt)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button className="text-xs text-[#E8FF00] hover:text-white transition-colors">
                        Edit
                      </button>
                      <button className="text-xs text-red-500 hover:text-red-400 transition-colors">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
