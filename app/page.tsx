'use client'

import { useState, useMemo } from 'react'
import { mockSignals, mockProjects } from '@/lib/mock-data'
import { StatCard } from '@/components/StatCard'
import { SignalCard } from '@/components/SignalCard'
import { PageHeader } from '@/components/PageHeader'
import { TrendStageBadge } from '@/components/TrendStageBadge'
import { PlatformIcon } from '@/components/PlatformIcon'

type Category = 'All' | 'Fashion' | 'Music' | 'Beauty' | 'Food' | 'Tech' | 'Sport' | 'Culture' | 'Art'

export default function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')

  const categories: Category[] = ['All', 'Fashion', 'Music', 'Beauty', 'Food', 'Tech', 'Sport', 'Culture', 'Art']

  const filteredSignals = useMemo(() => {
    if (selectedCategory === 'All') return mockSignals
    return mockSignals.filter((s) => s.category === selectedCategory)
  }, [selectedCategory])

  const topSignals = mockSignals
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 3)

  const emergingCount = mockSignals.filter((s) => s.trendStage === 'emerging').length
  const avgRelevance = Math.round(
    mockSignals.reduce((sum, s) => sum + s.relevanceScore, 0) / mockSignals.length
  )

  const sentimentBreakdown = {
    positive: mockSignals.filter((s) => s.sentiment === 'positive').length,
    neutral: mockSignals.filter((s) => s.sentiment === 'neutral').length,
    negative: mockSignals.filter((s) => s.sentiment === 'negative').length,
    mixed: mockSignals.filter((s) => s.sentiment === 'mixed').length,
  }

  const totalSentiment = sentimentBreakdown.positive + sentimentBreakdown.neutral + sentimentBreakdown.negative + sentimentBreakdown.mixed

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Real-time insights into emerging trends and consumer signals"
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4 mb-12">
        <StatCard label="Total Signals" value={mockSignals.length} />
        <StatCard label="Emerging Signals" value={emergingCount} trend="up" />
        <StatCard label="Active Projects" value={mockProjects.filter((p) => p.status === 'active').length} />
        <StatCard label="Avg Relevance" value={`${avgRelevance}%`} />
      </div>

      {/* What's Moving Section */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">What's Moving</h2>
        <div className="grid grid-cols-3 gap-4">
          {topSignals.map((signal) => (
            <SignalCard key={signal.id} signal={signal} compact />
          ))}
        </div>
      </div>

      {/* Rising Creators */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">Rising Creators</h2>
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-[#111111] border border-[#222222] rounded-lg p-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E8FF00] to-[#E8FF00]/50 mb-3"></div>
              <h3 className="text-sm font-bold text-white">@creator{i}_name</h3>
              <p className="text-xs text-gray-500 mt-1">Fashion & Lifestyle</p>
              <div className="mt-3 flex gap-2">
                <span className="text-xs bg-[#1a1a1a] text-gray-300 px-2 py-1 rounded-full">2.4M followers</span>
                <span className="text-xs bg-[#1a1a1a] text-gray-300 px-2 py-1 rounded-full">High engagement</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sentiment Overview */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">Sentiment Overview</h2>
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <div className="flex items-end h-20 gap-2">
            <div className="flex-1 bg-green-900/60 rounded-t-lg relative group" style={{ height: `${(sentimentBreakdown.positive / totalSentiment) * 100}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white whitespace-nowrap">
                {sentimentBreakdown.positive}
              </div>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-2 left-1/2 -translate-x-1/2 text-xs bg-black px-2 py-1 rounded text-white">
                Positive
              </div>
            </div>
            <div className="flex-1 bg-yellow-900/60 rounded-t-lg relative group" style={{ height: `${(sentimentBreakdown.neutral / totalSentiment) * 100}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white whitespace-nowrap">
                {sentimentBreakdown.neutral}
              </div>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-2 left-1/2 -translate-x-1/2 text-xs bg-black px-2 py-1 rounded text-white">
                Neutral
              </div>
            </div>
            <div className="flex-1 bg-orange-900/60 rounded-t-lg relative group" style={{ height: `${(sentimentBreakdown.mixed / totalSentiment) * 100}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white whitespace-nowrap">
                {sentimentBreakdown.mixed}
              </div>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-2 left-1/2 -translate-x-1/2 text-xs bg-black px-2 py-1 rounded text-white">
                Mixed
              </div>
            </div>
            <div className="flex-1 bg-red-900/60 rounded-t-lg relative group" style={{ height: `${(sentimentBreakdown.negative / totalSentiment) * 100}%` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white whitespace-nowrap">
                {sentimentBreakdown.negative}
              </div>
              <div className="opacity-0 group-hover:opacity-100 absolute bottom-2 left-1/2 -translate-x-1/2 text-xs bg-black px-2 py-1 rounded text-white">
                Negative
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#222222] grid grid-cols-4 gap-2 text-xs text-gray-600">
            <span>Positive: {sentimentBreakdown.positive}</span>
            <span>Neutral: {sentimentBreakdown.neutral}</span>
            <span>Mixed: {sentimentBreakdown.mixed}</span>
            <span>Negative: {sentimentBreakdown.negative}</span>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Latest Signals</h2>
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-light transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#E8FF00] text-black'
                  : 'bg-[#111111] text-gray-400 border border-[#222222] hover:border-[#333333]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Latest Signals Table */}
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
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222222]">
            {filteredSignals.slice(0, 8).map((signal) => (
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Insights Box */}
      <div className="mt-12 bg-gradient-to-br from-[#111111] to-[#0a0a0a] border border-[#222222] rounded-lg p-8">
        <h3 className="text-lg font-bold text-white mb-4">What This Means</h3>
        <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
          <p>
            The data reveals a clear bifurcation in Gen Z consumer behavior: quiet luxury and minimalism are peaking as aesthetic
            choices, while simultaneously, nostalgic and bold aesthetics (Y2K, dopamine dressing) are growing in parallel. This suggests
            a fragmentation of taste—no single aesthetic dominates anymore.
          </p>
          <p>
            The creator economy signals are strongest across Fashion, Beauty, and Music categories. Brands that enable creator
            partnerships and co-creation are capturing disproportionate audience attention. Sustainability has shifted from niche to
            baseline expectation, particularly among affluent demographics.
          </p>
          <p>
            Emerging opportunities lie in the intersection of AI/tech with physical fashion (try-on tech, personalization) and in
            audio-first branding strategies. The resale and second-hand markets continue to outpace new retail, signaling a structural
            shift in consumer purchasing patterns.
          </p>
        </div>
      </div>
    </div>
  )
}
