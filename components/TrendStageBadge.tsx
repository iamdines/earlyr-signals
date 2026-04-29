import { TrendStage } from '@/lib/mock-data'

interface TrendStageBadgeProps {
  stage: TrendStage
}

export function TrendStageBadge({ stage }: TrendStageBadgeProps) {
  const colors: Record<TrendStage, string> = {
    emerging: 'bg-violet-900/40 text-violet-300 border-violet-700',
    growing: 'bg-emerald-900/40 text-emerald-300 border-emerald-700',
    peaking: 'bg-yellow-900/40 text-yellow-300 border-yellow-700',
    fading: 'bg-zinc-800 text-zinc-400 border-zinc-700',
  }

  const labels: Record<TrendStage, string> = {
    emerging: 'Emerging',
    growing: 'Growing',
    peaking: 'Peaking',
    fading: 'Fading',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[stage]}`}>
      {labels[stage]}
    </span>
  )
}
