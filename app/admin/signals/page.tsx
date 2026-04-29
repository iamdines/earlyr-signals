'use client'

import { mockSignals } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import { TrendStageBadge } from '@/components/TrendStageBadge'
import { PlatformIcon } from '@/components/PlatformIcon'

export default function AdminSignalsPage() {
  return (
    <div>
      <PageHeader title="Manage Signals" subtitle="Admin view and control of all signal entries" />

      <div className="bg-[#111111] border border-[#222222] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-[#222222] bg-[#0a0a0a]">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Signal</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Platform</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Category</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Trend</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Relevance</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Added</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222222]">
            {mockSignals.map((signal) => (
              <tr key={signal.id} className="hover:bg-[#1a1a1a] transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-white">{signal.title}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <PlatformIcon platform={signal.platform} />
                    <span className="text-xs text-gray-400">{signal.platform}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-gray-400">{signal.category}</span>
                </td>
                <td className="px-6 py-4">
                  <TrendStageBadge stage={signal.trendStage} />
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold text-white">{signal.relevanceScore}%</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-gray-600">{signal.dateAdded}</span>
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
