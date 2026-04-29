'use client'

import { useState, useMemo } from 'react'
import { mockSignals, Platform, Category, TrendStage, Sentiment } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import { PlatformIcon } from '@/components/PlatformIcon'
import { TrendStageBadge } from '@/components/TrendStageBadge'
import { SentimentBadge } from '@/components/SentimentBadge'
import Link from 'next/link'

export default function SignalsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'All'>('All')
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All')
  const [selectedTrend, setSelectedTrend] = useState<TrendStage | 'All'>('All')
  const [selectedSentiment, setSelectedSentiment] = useState<Sentiment | 'All'>('All')
  const [expandedSignalId, setExpandedSignalId] = useState<string | null>(null)

  const platforms: (Platform | 'All')[] = ['All', 'TikTok', 'Instagram', 'Reddit', 'YouTube', 'Twitter', 'Manual']
  const categories: (Category | 'All')[] = ['All', 'Fashion', 'Music', 'Beauty', 'Food', 'Tech', 'Sport', 'Culture', 'Art']
  const trends: (TrendStage | 'All')[] = ['All', 'emerging', 'growing', 'peaking', 'fading']
  const sentiments: (Sentiment | 'All')[] = ['All', 'positive', 'neutral', 'negative', 'mixed']

  const filtered = useMemo(() => {
    return mockSignals.filter((signal) => {
      const matchesSearch = signal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        signal.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPlatform = selectedPlatform === 'All' || signal.platform === selectedPlatform
      const matchesCategory = selectedCategory === 'All' || signal.category === selectedCategory
      const matchesTrend = selectedTrend === 'All' || signal.trendStage === selectedTrend
      const matchesSentiment = selectedSentiment === 'All' || signal.sentiment === selectedSentiment

      return matchesSearch && matchesPlatform && matchesCategory && matchesTrend && matchesSentiment
    })
  }, [searchTerm, selectedPlatform, selectedCategory, selectedTrend, selectedSentiment])

  return (
    <div>
      <PageHeader
        title="Signal Database"
        subtitle="Complete database of tracked trends and consumer signals"
        action={{ label: 'Add Signal', href: '/signals/new' }}
      />

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search signals..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 bg-[#111111] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
        />
      </div>

      {/* Filters */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div>
          <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Platform</label>
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value as Platform | 'All')}
            className="w-full px-3 py-2 bg-[#111111] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]"
          >
            {platforms.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as Category | 'All')}
            className="w-full px-3 py-2 bg-[#111111] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Trend Stage</label>
          <select
            value={selectedTrend}
            onChange={(e) => setSelectedTrend(e.target.value as TrendStage | 'All')}
            className="w-full px-3 py-2 bg-[#111111] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]"
          >
            {trends.map((t) => (
              <option key={t} value={t}>{t === 'All' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 uppercase mb-2 block">Sentiment</label>
          <select
            value={selectedSentiment}
            onChange={(e) => setSelectedSentiment(e.target.value as Sentiment | 'All')}
            className="w-full px-3 py-2 bg-[#111111] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]"
          >
            {sentiments.map((s) => (
              <option key={s} value={s}>{s === 'All' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-xs text-gray-600 mb-4">{filtered.length} signals match your filters</p>

      {/* Signals Table */}
      <div className="bg-[#111111] border border-[#222222] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-[#222222] bg-[#0a0a0a]">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Signal</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Platform</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Category</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Trend</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Sentiment</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Relevance</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Confidence</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-gray-500 uppercase">Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222222]">
            {filtered.map((signal) => (
              <tr
                key={signal.id}
                className="hover:bg-[#1a1a1a] transition-colors cursor-pointer"
                onClick={() => setExpandedSignalId(expandedSignalId === signal.id ? null : signal.id)}
              >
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
                  <SentimentBadge sentiment={signal.sentiment} />
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold text-white">{signal.relevanceScore}%</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold text-white">{signal.confidenceScore}%</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-gray-600">{signal.dateAdded}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Expanded Signal Detail */}
      {expandedSignalId && (
        <div className="mt-8 bg-[#111111] border border-[#222222] rounded-lg p-8">
          {(() => {
            const signal = mockSignals.find((s) => s.id === expandedSignalId)
            if (!signal) return null

            return (
              <div>
                <div className="flex items-start justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">{signal.title}</h2>
                  <button
                    onClick={() => setExpandedSignalId(null)}
                    className="text-gray-500 hover:text-white transition-colors text-lg"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-sm text-gray-400 mb-6">{signal.description}</p>

                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="text-xs font-bold text-gray-600 uppercase mb-2">Signal Details</p>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-gray-600">Platform:</span> <span className="text-white">{signal.platform}</span></p>
                      <p><span className="text-gray-600">Category:</span> <span className="text-white">{signal.category}</span></p>
                      <p><span className="text-gray-600">Audience:</span> <span className="text-white">{signal.audience}</span></p>
                      <p><span className="text-gray-600">Trend Stage:</span> <TrendStageBadge stage={signal.trendStage} /></p>
                      <p><span className="text-gray-600">Sentiment:</span> <SentimentBadge sentiment={signal.sentiment} /></p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-gray-600 uppercase mb-2">Scores</p>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Relevance Score</p>
                        <div className="w-full bg-[#0a0a0a] rounded h-2">
                          <div
                            className="bg-[#E8FF00] rounded h-2"
                            style={{ width: `${signal.relevanceScore}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-white font-bold mt-1">{signal.relevanceScore}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Confidence Score</p>
                        <div className="w-full bg-[#0a0a0a] rounded h-2">
                          <div
                            className="bg-emerald-500 rounded h-2"
                            style={{ width: `${signal.confidenceScore}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-white font-bold mt-1">{signal.confidenceScore}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-xs font-bold text-gray-600 uppercase mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {signal.tags.map((tag) => (
                      <span key={tag} className="text-xs text-[#E8FF00] bg-[#1a1a1a] px-3 py-1 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6 pt-6 border-t border-[#222222]">
                  <p className="text-xs font-bold text-gray-600 uppercase mb-2">Notes</p>
                  <p className="text-sm text-gray-300">{signal.notes}</p>
                </div>

                <div className="pt-6 border-t border-[#222222]">
                  <a
                    href={signal.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#E8FF00] hover:text-white transition-colors"
                  >
                    View Source →
                  </a>
                </div>
              </div>
            )
          })()}
        </div>
      )}
    </div>
  )
}
