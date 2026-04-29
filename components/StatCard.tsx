interface StatCardProps {
  label: string
  value: string | number
  subtext?: string
  trend?: 'up' | 'down'
}

export function StatCard({ label, value, subtext, trend }: StatCardProps) {
  return (
    <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
      <p className="text-xs font-light text-gray-500 uppercase tracking-wide">{label}</p>
      <div className="mt-3 flex items-end gap-2">
        <p className="text-3xl font-bold text-white">{value}</p>
        {trend && (
          <span className={`text-xs font-light ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
            {trend === 'up' ? '↑' : '↓'}
          </span>
        )}
      </div>
      {subtext && <p className="text-xs text-gray-600 mt-2">{subtext}</p>}
    </div>
  )
}
