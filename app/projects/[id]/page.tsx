'use client'

import { mockProjects, mockBrands, mockSignals, mockFeedback, getSignalsByProject, getBrandById, getFeedbackByProject } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import { SignalCard } from '@/components/SignalCard'
import { SentimentBadge } from '@/components/SentimentBadge'
import { formatDate } from '@/lib/utils'

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = mockProjects.find((p) => p.id === params.id)
  const brand = project ? getBrandById(project.brandId) : null
  const signals = project ? getSignalsByProject(project.id) : []
  const feedback = project ? getFeedbackByProject(project.id) : []

  if (!project) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-white">Project not found</h1>
      </div>
    )
  }

  const statusColors = {
    active: 'bg-emerald-900/40 text-emerald-300 border-emerald-700',
    completed: 'bg-zinc-800 text-zinc-400 border-zinc-700',
    draft: 'bg-yellow-900/40 text-yellow-300 border-yellow-700',
  }

  // Calculate sentiment for linked signals
  const sentimentBreakdown = {
    positive: signals.filter((s) => s.sentiment === 'positive').length,
    neutral: signals.filter((s) => s.sentiment === 'neutral').length,
    negative: signals.filter((s) => s.sentiment === 'negative').length,
    mixed: signals.filter((s) => s.sentiment === 'mixed').length,
  }

  const avgRelevance = signals.length > 0
    ? Math.round(signals.reduce((sum, s) => sum + s.relevanceScore, 0) / signals.length)
    : 0

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">{brand?.name}</p>
            <h1 className="text-3xl font-bold text-white">{project.title}</h1>
          </div>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusColors[project.status]}`}>
            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
          </span>
        </div>
        <p className="text-gray-400">{project.description}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-12">
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-4">
          <p className="text-xs text-gray-600 uppercase mb-2">Signals Tracked</p>
          <p className="text-2xl font-bold text-white">{signals.length}</p>
        </div>
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-4">
          <p className="text-xs text-gray-600 uppercase mb-2">Avg Relevance</p>
          <p className="text-2xl font-bold text-white">{avgRelevance}%</p>
        </div>
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-4">
          <p className="text-xs text-gray-600 uppercase mb-2">Feedback Received</p>
          <p className="text-2xl font-bold text-white">{feedback.length}</p>
        </div>
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-4">
          <p className="text-xs text-gray-600 uppercase mb-2">Avg Rating</p>
          <p className="text-2xl font-bold text-white">
            {feedback.length > 0
              ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
              : '-'}
          </p>
        </div>
      </div>

      {/* Key Signals */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">Key Signals</h2>
        {signals.length > 0 ? (
          <div className="grid grid-cols-2 gap-6">
            {signals.map((signal) => (
              <SignalCard key={signal.id} signal={signal} compact />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 py-8 text-center">No signals linked to this project yet</p>
        )}
      </div>

      {/* Audience Mood */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">Audience Mood</h2>
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <div className="flex items-end h-24 gap-2 mb-6">
            <div className="flex-1 bg-green-900/60 rounded-t-lg relative" style={{ height: `${(sentimentBreakdown.positive / signals.length) * 100 || 10}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white">
                {sentimentBreakdown.positive}
              </div>
            </div>
            <div className="flex-1 bg-yellow-900/60 rounded-t-lg relative" style={{ height: `${(sentimentBreakdown.neutral / signals.length) * 100 || 10}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white">
                {sentimentBreakdown.neutral}
              </div>
            </div>
            <div className="flex-1 bg-orange-900/60 rounded-t-lg relative" style={{ height: `${(sentimentBreakdown.mixed / signals.length) * 100 || 10}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white">
                {sentimentBreakdown.mixed}
              </div>
            </div>
            <div className="flex-1 bg-red-900/60 rounded-t-lg relative" style={{ height: `${(sentimentBreakdown.negative / signals.length) * 100 || 10}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white">
                {sentimentBreakdown.negative}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 text-xs text-gray-600 pt-6 border-t border-[#222222]">
            <span>Positive: {sentimentBreakdown.positive}</span>
            <span>Neutral: {sentimentBreakdown.neutral}</span>
            <span>Mixed: {sentimentBreakdown.mixed}</span>
            <span>Negative: {sentimentBreakdown.negative}</span>
          </div>
        </div>
      </div>

      {/* Insight Summary */}
      <div className="mb-12 bg-gradient-to-br from-[#111111] to-[#0a0a0a] border border-[#222222] rounded-lg p-8">
        <h2 className="text-xl font-bold text-white mb-4">Insight Summary</h2>
        <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
          <p>
            Based on {signals.length} tracked signals, this project captures a convergence of {signals.length > 0 ? signals.map(s => s.category).slice(0, 2).join(' and ') : 'emerging'} trends
            with strong consumer sentiment. The data reveals a {signals.length > 0 && sentimentBreakdown.positive > sentimentBreakdown.negative ? 'predominantly positive' : 'mixed'} perception trajectory.
          </p>
          <p>
            Key behavioral indicators show {signals.length > 0 ? signals.filter(s => s.trendStage === 'emerging').length : 0} emerging signals with high growth potential and
            {signals.length > 0 ? signals.filter(s => s.trendStage === 'peaking').length : 0} signals at peak adoption. Market timing appears {signals.length > 0 && avgRelevance > 80 ? 'optimal' : 'strategic'} for product development.
          </p>
        </div>
      </div>

      {/* Recommendations */}
      <div className="grid grid-cols-2 gap-6 mb-12">
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-4">Recommended Creative Direction</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex gap-3">
              <span className="text-[#E8FF00]">•</span>
              <span>Emphasize authenticity and sustainability alignment with core audience values</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#E8FF00]">•</span>
              <span>Leverage creator partnerships for organic reach and cultural credibility</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#E8FF00]">•</span>
              <span>Develop community-driven narrative with user-generated content at center</span>
            </li>
          </ul>
        </div>

        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-4">Recommended Next Steps</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex gap-3">
              <span className="text-[#E8FF00]">•</span>
              <span>Conduct deep-dive interviews with creators in emerging trend segments</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#E8FF00]">•</span>
              <span>Develop prototype testing with 500+ target demographic respondents</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[#E8FF00]">•</span>
              <span>Establish weekly monitoring cadence for competitive signal tracking</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Feedback Summary */}
      {feedback.length > 0 && (
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-8">
          <h2 className="text-xl font-bold text-white mb-6">Feedback Summary</h2>
          <div className="space-y-4">
            {feedback.slice(0, 3).map((fb) => (
              <div key={fb.id} className="border-b border-[#222222] pb-4 last:border-b-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <p className="text-sm text-gray-400">{fb.productType}</p>
                    <p className="text-xs text-gray-600">{formatDate(fb.submittedAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">★ {fb.rating}/5</span>
                    <SentimentBadge sentiment={fb.emotionalReaction === 'excited' || fb.emotionalReaction === 'inspired' ? 'positive' : 'mixed'} />
                  </div>
                </div>
                <p className="text-sm text-gray-300">{fb.writtenResponse}</p>
              </div>
            ))}
          </div>
          {feedback.length > 3 && (
            <p className="text-xs text-gray-600 mt-4">+{feedback.length - 3} more responses</p>
          )}
        </div>
      )}

      {/* Export Button */}
      <div className="mt-8 flex justify-end">
        <button className="px-6 py-3 bg-[#E8FF00] text-black font-bold rounded-lg hover:bg-opacity-90 transition-colors">
          Export Report as PDF
        </button>
      </div>
    </div>
  )
}
