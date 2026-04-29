'use client'

import { mockBrands } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'

export default function AdminBrandsPage() {
  return (
    <div>
      <PageHeader title="Manage Brands" subtitle="Admin view of all tracked brands" />

      <div className="grid grid-cols-2 gap-6">
        {mockBrands.map((brand) => (
          <div key={brand.id} className="bg-[#111111] border border-[#222222] rounded-lg p-6 hover:border-[#333333] transition-colors">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#E8FF00] to-[#E8FF00]/50 flex items-center justify-center">
                <span className="text-xs font-bold text-black">{brand.logo}</span>
              </div>
              <div className="flex gap-2">
                <button className="text-xs text-[#E8FF00] hover:text-white transition-colors">Edit</button>
                <button className="text-xs text-red-500 hover:text-red-400 transition-colors">Delete</button>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white mb-2">{brand.name}</h3>
            <p className="text-xs text-gray-600 uppercase mb-3">{brand.industry}</p>
            <p className="text-sm text-gray-400">{brand.description}</p>
          </div>
        ))}
      </div>

      {/* Add Brand Form */}
      <div className="mt-12 bg-[#111111] border border-[#222222] rounded-lg p-8">
        <h2 className="text-xl font-bold text-white mb-6">Add New Brand</h2>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-bold text-white mb-2">Brand Name</label>
            <input
              type="text"
              placeholder="e.g., Nike"
              className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-white mb-2">Industry</label>
            <input
              type="text"
              placeholder="e.g., Fashion & Apparel"
              className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold text-white mb-2">Description</label>
          <textarea
            placeholder="Brief overview of the brand..."
            rows={3}
            className="w-full px-4 py-2 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
          />
        </div>

        <button className="px-6 py-3 bg-[#E8FF00] text-black font-bold rounded-lg hover:bg-opacity-90 transition-colors">
          Add Brand
        </button>
      </div>
    </div>
  )
}
