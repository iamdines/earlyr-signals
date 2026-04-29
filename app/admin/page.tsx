'use client'

import { mockSignals, mockBrands, mockProjects, mockFeedback } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import Link from 'next/link'
import { Settings, Database, Users, MessageSquare } from 'lucide-react'

export default function AdminPage() {
  return (
    <div>
      <PageHeader title="Admin" subtitle="Platform management and oversight" />

      {/* Overview Stats */}
      <div className="grid grid-cols-4 gap-4 mb-12">
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <p className="text-xs text-gray-600 uppercase mb-2 flex items-center gap-2">
            <Database className="w-4 h-4" />
            Total Signals
          </p>
          <p className="text-3xl font-bold text-white">{mockSignals.length}</p>
        </div>

        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <p className="text-xs text-gray-600 uppercase mb-2 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Tracked Brands
          </p>
          <p className="text-3xl font-bold text-white">{mockBrands.length}</p>
        </div>

        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <p className="text-xs text-gray-600 uppercase mb-2 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Active Projects
          </p>
          <p className="text-3xl font-bold text-white">{mockProjects.filter((p) => p.status === 'active').length}</p>
        </div>

        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6">
          <p className="text-xs text-gray-600 uppercase mb-2 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Feedback Responses
          </p>
          <p className="text-3xl font-bold text-white">{mockFeedback.length}</p>
        </div>
      </div>

      {/* Admin Sections */}
      <div className="grid grid-cols-2 gap-6">
        <Link href="/admin/signals">
          <div className="bg-[#111111] border border-[#222222] rounded-lg p-8 hover:border-[#333333] transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-[#E8FF00]" />
              <h3 className="text-lg font-bold text-white">Manage Signals</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              View, edit, and delete signals from the database
            </p>
            <p className="text-xs text-[#E8FF00]">Manage Signals →</p>
          </div>
        </Link>

        <Link href="/admin/brands">
          <div className="bg-[#111111] border border-[#222222] rounded-lg p-8 hover:border-[#333333] transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-[#E8FF00]" />
              <h3 className="text-lg font-bold text-white">Manage Brands</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Add and manage brand profiles and settings
            </p>
            <p className="text-xs text-[#E8FF00]">Manage Brands →</p>
          </div>
        </Link>

        <Link href="/admin/projects">
          <div className="bg-[#111111] border border-[#222222] rounded-lg p-8 hover:border-[#333333] transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-6 h-6 text-[#E8FF00]" />
              <h3 className="text-lg font-bold text-white">Manage Projects</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Oversee all brand intelligence projects
            </p>
            <p className="text-xs text-[#E8FF00]">Manage Projects →</p>
          </div>
        </Link>

        <Link href="/feedback/responses">
          <div className="bg-[#111111] border border-[#222222] rounded-lg p-8 hover:border-[#333333] transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="w-6 h-6 text-[#E8FF00]" />
              <h3 className="text-lg font-bold text-white">View Feedback</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Review all collected user feedback and ratings
            </p>
            <p className="text-xs text-[#E8FF00]">View Feedback →</p>
          </div>
        </Link>
      </div>

      {/* System Health */}
      <div className="mt-12 bg-[#111111] border border-[#222222] rounded-lg p-8">
        <h2 className="text-xl font-bold text-white mb-6">System Health</h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-[#222222]">
            <div>
              <p className="text-sm font-bold text-white">Database Status</p>
              <p className="text-xs text-gray-600">All data synced</p>
            </div>
            <span className="px-3 py-1 bg-green-900/40 text-green-300 border border-green-700 rounded-full text-xs font-medium">
              Healthy
            </span>
          </div>

          <div className="flex items-center justify-between pb-4 border-b border-[#222222]">
            <div>
              <p className="text-sm font-bold text-white">API Endpoints</p>
              <p className="text-xs text-gray-600">All routes responding</p>
            </div>
            <span className="px-3 py-1 bg-green-900/40 text-green-300 border border-green-700 rounded-full text-xs font-medium">
              Healthy
            </span>
          </div>

          <div className="flex items-center justify-between pb-4 border-b border-[#222222]">
            <div>
              <p className="text-sm font-bold text-white">Data Integrity</p>
              <p className="text-xs text-gray-600">Last check: 2 hours ago</p>
            </div>
            <span className="px-3 py-1 bg-green-900/40 text-green-300 border border-green-700 rounded-full text-xs font-medium">
              Healthy
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-white">Performance</p>
              <p className="text-xs text-gray-600">Avg response: 145ms</p>
            </div>
            <span className="px-3 py-1 bg-green-900/40 text-green-300 border border-green-700 rounded-full text-xs font-medium">
              Healthy
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
