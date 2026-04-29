import { Signal } from '@/lib/mock-data'
import { TrendStageBadge } from './TrendStageBadge'
import { SentimentBadge } from './SentimentBadge'
import { PlatformIcon } from './PlatformIcon'
import { formatDate } from '@/lib/utils'

interface SignalCardProps {
  signal: Signal
  compact?: boolean
}

export function SignalCard({ signal, compact = false }: SignalCardProps) {
  if (compact) {
    return (
      <div className="bg-[#111111] border border-[#222222] rounded-lg p-4 hover:border-[#333333] transition-colors">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <PlatformIcon platform={signal.platform} />
              <h3 className="text-sm font-bold text-white">{signal.title}</h3>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2">{signal.description}</p>
          </div>
          <TrendStageBadge stage={signal.trendStage} />
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#222222]">
          <div className="flex-1">
            <p className="text-xs text-gray-600">Relevance: {signal.relevanceScore}</p>
          </div>
          <span className="text-xs text-gray-600">{formatDate(signal.dateAdded)}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <PlatformIcon platform={signal.platform} />
            <h3 className="text-lg font-bold text-white">{signal.title}</h3>
          </div>
          <p className="text-sm text-gray-400">{signal.description}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="text-xs bg-[#1a1a1a] text-gray-300 px-2 py-1 rounded-full">
            {signal.category}
          </span>
          <span className="text-xs bg-[#1a1a1a] text-gray-300 px-2 py-1 rounded-full">
            {signal.audience}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-[#0a0a0a] rounded p-2">
            <p className="text-gray-600">Relevance</p>
            <p className="text-white font-bold">{signal.relevanceScore}%</p>
          </div>
          <div className="bg-[#0a0a0a] rounded p-2">
            <p className="text-gray-600">Confidence</p>
            <p className="text-white font-bold">{signal.confidenceScore}%</p>
          </div>
          <div className="bg-[#0a0a0a] rounded p-2">
            <p className="text-gray-600">Trend</p>
            <TrendStageBadge stage={signal.trendStage} />
          </div>
        </div>

        <div className="flex flex-wrap gap-1 pt-2">
          {signal.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs text-[#E8FF00] bg-[#1a1a1a] px-2 py-1 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#222222] flex justify-between text-xs text-gray-600">
        <span>Added {formatDate(signal.dateAdded)}</span>
        <SentimentBadge sentiment={signal.sentiment} />
      </div>
    </div>
  )
}
