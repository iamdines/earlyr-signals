'use client'

import { mockFeedback, mockProjects } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import { formatDate } from '@/lib/utils'

export default function FeedbackResponsesPage() {
  const getProjectName = (projectId: string) => {
    return mockProjects.find((p) => p.id === projectId)?.title || 'Unknown Project'
  }

  return (
    <div>
      <PageHeader title="Feedback Responses" subtitle="Admin view of all feedback collected" />

      <div className="bg-[#111111] border border-[#222222] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-[#222222] bg-[#0a0a0a]">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Product</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Rating</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Reaction</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Share</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Buy</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Comment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222222]">
            {mockFeedback.map((fb) => (
              <tr key={fb.id} className="hover:bg-[#1a1a1a] transition-colors">
                <td className="px-6 py-4 text-xs text-gray-600">{formatDate(fb.submittedAt)}</td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-bold text-white">{fb.productType}</p>
                    <p className="text-xs text-gray-600">{getProjectName(fb.projectId)}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-white">{'★'.repeat(fb.rating)}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-gray-400 capitalize">{fb.emotionalReaction}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-bold ${fb.wouldShare ? 'text-green-400' : 'text-red-400'}`}>
                    {fb.wouldShare ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-bold ${fb.wouldBuy ? 'text-green-400' : 'text-red-400'}`}>
                    {fb.wouldBuy ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-xs text-gray-400 line-clamp-2">{fb.writtenResponse}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
