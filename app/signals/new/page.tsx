'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PageHeader } from '@/components/PageHeader'
import { Platform, Category, TrendStage, Sentiment, AudienceType } from '@/lib/mock-data'

export default function AddSignalPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    platform: 'TikTok' as Platform,
    category: 'Fashion' as Category,
    sourceUrl: '',
    description: '',
    audience: 'Gen Z' as AudienceType,
    sentiment: 'positive' as Sentiment,
    trendStage: 'emerging' as TrendStage,
    relevanceScore: 50,
    confidenceScore: 50,
    notes: '',
    tags: '',
  })

  const [submitSuccess, setSubmitSuccess] = useState(false)

  const platforms: Platform[] = ['TikTok', 'Instagram', 'Reddit', 'YouTube', 'Twitter', 'Manual']
  const categories: Category[] = ['Fashion', 'Music', 'Beauty', 'Food', 'Tech', 'Sport', 'Culture', 'Art']
  const trendStages: TrendStage[] = ['emerging', 'growing', 'peaking', 'fading']
  const sentiments: Sentiment[] = ['positive', 'neutral', 'negative', 'mixed']
  const audiences: AudienceType[] = ['Gen Z', 'Millennial', 'Gen X', 'Mixed']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitSuccess(true)

    setTimeout(() => {
      router.push('/signals')
    }, 2000)
  }

  if (submitSuccess) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-white mb-2">Signal Added</h2>
          <p className="text-gray-500">Redirecting to signals database...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader title="Add New Signal" subtitle="Track an emerging trend or consumer insight" />

      <div className="max-w-2xl bg-[#111111] border border-[#222222] rounded-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Signal Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Digital wellness movement"
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed description of the signal..."
              rows={4}
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Platform & Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-white mb-2">Platform</label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value as Platform })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white focus:outline-none focus:border-[#E8FF00]"
              >
                {platforms.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-white mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white focus:outline-none focus:border-[#E8FF00]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Audience & Sentiment */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-white mb-2">Target Audience</label>
              <select
                value={formData.audience}
                onChange={(e) => setFormData({ ...formData, audience: e.target.value as AudienceType })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white focus:outline-none focus:border-[#E8FF00]"
              >
                {audiences.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-white mb-2">Sentiment</label>
              <select
                value={formData.sentiment}
                onChange={(e) => setFormData({ ...formData, sentiment: e.target.value as Sentiment })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white focus:outline-none focus:border-[#E8FF00]"
              >
                {sentiments.map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Trend Stage */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Trend Stage</label>
            <div className="grid grid-cols-4 gap-2">
              {trendStages.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setFormData({ ...formData, trendStage: stage })}
                  className={`py-2 px-4 rounded-lg text-sm font-light transition-colors ${
                    formData.trendStage === stage
                      ? 'bg-[#E8FF00] text-black'
                      : 'bg-[#0a0a0a] border border-[#222222] text-gray-400 hover:border-[#333333]'
                  }`}
                >
                  {stage.charAt(0).toUpperCase() + stage.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Relevance & Confidence Scores */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-white mb-2">
                Relevance Score: {formData.relevanceScore}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.relevanceScore}
                onChange={(e) => setFormData({ ...formData, relevanceScore: parseInt(e.target.value) })}
                className="w-full accent-[#E8FF00]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-white mb-2">
                Confidence Score: {formData.confidenceScore}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.confidenceScore}
                onChange={(e) => setFormData({ ...formData, confidenceScore: parseInt(e.target.value) })}
                className="w-full accent-[#E8FF00]"
              />
            </div>
          </div>

          {/* Source URL */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Source URL</label>
            <input
              type="url"
              value={formData.sourceUrl}
              onChange={(e) => setFormData({ ...formData, sourceUrl: e.target.value })}
              placeholder="https://..."
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Notes & Analysis</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Key insights and strategic implications..."
              rows={3}
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Tags (comma-separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="e.g., wellness, digital, generational"
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-6 border-t border-[#222222]">
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-[#E8FF00] text-black text-sm font-bold rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Add Signal
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-6 py-3 bg-[#0a0a0a] text-white border border-[#222222] text-sm font-bold rounded-lg hover:border-[#333333] transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
