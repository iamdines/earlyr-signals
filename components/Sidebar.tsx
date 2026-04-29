'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  BarChart3,
  Zap,
  Plus,
  FolderOpen,
  LineChart,
  MessageSquare,
  Settings,
  Home,
} from 'lucide-react'

export function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Signals', href: '/signals', icon: Zap },
    { name: 'Add Signal', href: '/signals/new', icon: Plus },
    { name: 'Projects', href: '/projects', icon: FolderOpen },
    { name: 'Reports', href: '/reports', icon: LineChart },
    { name: 'Feedback', href: '/feedback', icon: MessageSquare },
    { name: 'Admin', href: '/admin', icon: Settings },
  ]

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-[#0a0a0a] border-r border-[#222222] flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-[#222222]">
        <Link href="/">
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold tracking-tight text-white">
              EARLYR<span className="text-[#E8FF00]">_</span>SIGNALS
            </h1>
            <p className="text-xs text-gray-500 font-light">
              Spot what's moving before everyone else does.
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-light transition-colors',
                isActive
                  ? 'bg-[#E8FF00] text-black'
                  : 'text-gray-400 hover:text-white hover:bg-[#111111]'
              )}
            >
              <Icon className="w-4 h-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-[#222222] text-xs text-gray-600">
        <p className="text-center">v1.0 MVP</p>
      </div>
    </aside>
  )
}
