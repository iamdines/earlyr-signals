import { Sentiment } from '@/lib/mock-data'

interface SentimentBadgeProps {
  sentiment: Sentiment
}

export function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  const colors: Record<Sentiment, string> = {
    positive: 'bg-green-900/40 text-green-300 border-green-700',
    neutral: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    negative: 'bg-red-900/40 text-red-300 border-red-700',
    mixed: 'bg-orange-900/40 text-orange-300 border-orange-700',
  }

  const labels: Record<Sentiment, string> = {
    positive: 'Positive',
    neutral: 'Neutral',
    negative: 'Negative',
    mixed: 'Mixed',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[sentiment]}`}>
      {labels[sentiment]}
    </span>
  )
}
