'use client'

import { mockProjects, mockSignals, mockBrands } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'
import Link from 'next/link'

export default function ReportsPage() {
  return (
    <div>
      <PageHeader title="Reports" subtitle="Strategic insights and trend analysis" />

      <div className="grid grid-cols-3 gap-6">
        {/* Trending Signals Report */}
        <Link href="/projects">
          <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors cursor-pointer h-full">
            <h3 className="text-lg font-bold text-white mb-2">Trending Signals</h3>
            <p className="text-sm text-gray-400 mb-4">Top-performing signals across all categories this month</p>
            <div className="space-y-2 text-xs text-gray-600">
              <p>Updated: Today</p>
              <p>Signals Analyzed: {mockSignals.length}</p>
              <p className="text-[#E8FF00]">View Report →</p>
            </div>
          </div>
        </Link>

        {/* Brand Performance Report */}
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors h-full">
          <h3 className="text-lg font-bold text-white mb-2">Brand Performance</h3>
          <p className="text-sm text-gray-400 mb-4">Comparative analysis across tracked brands</p>
          <div className="space-y-2 text-xs text-gray-600">
            <p>Updated: Last 7 days</p>
            <p>Brands Tracked: {mockBrands.length}</p>
            <p className="text-[#E8FF00]">View Report →</p>
          </div>
        </div>

        {/* Project Performance Report */}
        <Link href="/projects">
          <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors cursor-pointer h-full">
            <h3 className="text-lg font-bold text-white mb-2">Project Performance</h3>
            <p className="text-sm text-gray-400 mb-4">Key metrics and insights by project</p>
            <div className="space-y-2 text-xs text-gray-600">
              <p>Updated: Last 24 hours</p>
              <p>Active Projects: {mockProjects.filter((p) => p.status === 'active').length}</p>
              <p className="text-[#E8FF00]">View Report →</p>
            </div>
          </div>
        </Link>

        {/* Category Deep Dive */}
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors h-full">
          <h3 className="text-lg font-bold text-white mb-2">Category Deep Dive</h3>
          <p className="text-sm text-gray-400 mb-4">In-depth analysis by product category</p>
          <div className="space-y-2 text-xs text-gray-600">
            <p>Updated: Weekly</p>
            <p>Categories: 8</p>
            <p className="text-[#E8FF00]">View Report →</p>
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors h-full">
          <h3 className="text-lg font-bold text-white mb-2">Sentiment Analysis</h3>
          <p className="text-sm text-gray-400 mb-4">Consumer sentiment trends across all platforms</p>
          <div className="space-y-2 text-xs text-gray-600">
            <p>Updated: Real-time</p>
            <p>Sources: 6 platforms</p>
            <p className="text-[#E8FF00]">View Report →</p>
          </div>
        </div>

        {/* Creator Analytics */}
        <div className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors h-full">
          <h3 className="text-lg font-bold text-white mb-2">Creator Analytics</h3>
          <p className="text-sm text-gray-400 mb-4">Rising creators and influence trends</p>
          <div className="space-y-2 text-xs text-gray-600">
            <p>Updated: Weekly</p>
            <p>Creators Tracked: 150+</p>
            <p className="text-[#E8FF00]">View Report →</p>
          </div>
        </div>
      </div>

      {/* Custom Report Builder */}
      <div className="mt-12 bg-gradient-to-br from-[#111111] to-[#0a0a0a] border border-[#222222] rounded-lg p-8">
        <h2 className="text-xl font-bold text-white mb-4">Build Custom Report</h2>
        <p className="text-gray-400 mb-6">
          Select custom parameters to generate a tailored analysis report for your specific needs.
        </p>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-2">Time Period</label>
            <select className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Last 6 months</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-2">Category Focus</label>
            <select className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]">
              <option>All Categories</option>
              <option>Fashion</option>
              <option>Beauty</option>
              <option>Music</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-2">Brand</label>
            <select className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white text-sm focus:outline-none focus:border-[#E8FF00]">
              <option>All Brands</option>
              {mockBrands.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        </div>

        <button className="px-6 py-3 bg-[#E8FF00] text-black font-bold rounded-lg hover:bg-opacity-90 transition-colors">
          Generate Report
        </button>
      </div>
    </div>
  )
}
