import { Platform } from '@/lib/mock-data'

interface PlatformIconProps {
  platform: Platform
}

export function PlatformIcon({ platform }: PlatformIconProps) {
  const icons: Record<Platform, string> = {
    TikTok: '🎵',
    Instagram: '📸',
    Reddit: '🔴',
    YouTube: '▶️',
    Twitter: '𝕏',
    Manual: '📝',
  }

  return <span className="text-lg">{icons[platform]}</span>
}
