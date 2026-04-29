'use client'

import { useState } from 'react'
import { EmotionalReaction } from '@/lib/mock-data'
import { PageHeader } from '@/components/PageHeader'

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    productName: '',
    rating: 0,
    writtenResponse: '',
    emotionalReaction: '' as EmotionalReaction | '',
    wouldShare: null as boolean | null,
    wouldBuy: null as boolean | null,
    whyOrWhyNot: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const emotionalReactions: EmotionalReaction[] = ['excited', 'neutral', 'bored', 'confused', 'inspired', 'sceptical']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        productName: '',
        rating: 0,
        writtenResponse: '',
        emotionalReaction: '',
        wouldShare: null,
        wouldBuy: null,
        whyOrWhyNot: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-white mb-2">Thank You</h2>
          <p className="text-gray-500">Your feedback has been recorded. We'll use it to improve our products.</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Share Your Feedback"
        subtitle="Help us understand what resonates with you"
      />

      <div className="max-w-2xl mx-auto bg-[#111111] border border-[#222222] rounded-lg p-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Product/Campaign Name */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Product or Campaign Name</label>
            <input
              type="text"
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              placeholder="e.g., Summer 2026 Collection"
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-bold text-white mb-4">How would you rate this? (1-5 stars)</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className={`text-3xl transition-colors ${
                    star <= formData.rating ? 'text-[#E8FF00]' : 'text-gray-600'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {/* Written Response */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">What are your thoughts?</label>
            <textarea
              value={formData.writtenResponse}
              onChange={(e) => setFormData({ ...formData, writtenResponse: e.target.value })}
              placeholder="Tell us what you really think..."
              rows={4}
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Emotional Reaction */}
          <div>
            <label className="block text-sm font-bold text-white mb-4">How does this make you feel?</label>
            <div className="grid grid-cols-3 gap-3">
              {emotionalReactions.map((reaction) => (
                <button
                  key={reaction}
                  type="button"
                  onClick={() => setFormData({ ...formData, emotionalReaction: reaction })}
                  className={`py-3 px-4 rounded-lg text-sm font-light transition-colors border ${
                    formData.emotionalReaction === reaction
                      ? 'bg-[#E8FF00] text-black border-[#E8FF00]'
                      : 'bg-[#0a0a0a] border-[#222222] text-gray-400 hover:border-[#333333]'
                  }`}
                >
                  {reaction.charAt(0).toUpperCase() + reaction.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Would Share */}
          <div>
            <label className="block text-sm font-bold text-white mb-4">Would you share this with friends?</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, wouldShare: true })}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-light transition-colors border ${
                  formData.wouldShare === true
                    ? 'bg-[#E8FF00] text-black border-[#E8FF00]'
                    : 'bg-[#0a0a0a] border-[#222222] text-gray-400 hover:border-[#333333]'
                }`}
              >
                Yes, definitely
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, wouldShare: false })}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-light transition-colors border ${
                  formData.wouldShare === false
                    ? 'bg-[#E8FF00] text-black border-[#E8FF00]'
                    : 'bg-[#0a0a0a] border-[#222222] text-gray-400 hover:border-[#333333]'
                }`}
              >
                Not really
              </button>
            </div>
          </div>

          {/* Would Buy */}
          <div>
            <label className="block text-sm font-bold text-white mb-4">Would you buy/use this?</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, wouldBuy: true })}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-light transition-colors border ${
                  formData.wouldBuy === true
                    ? 'bg-[#E8FF00] text-black border-[#E8FF00]'
                    : 'bg-[#0a0a0a] border-[#222222] text-gray-400 hover:border-[#333333]'
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, wouldBuy: false })}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-light transition-colors border ${
                  formData.wouldBuy === false
                    ? 'bg-[#E8FF00] text-black border-[#E8FF00]'
                    : 'bg-[#0a0a0a] border-[#222222] text-gray-400 hover:border-[#333333]'
                }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Why or Why Not */}
          <div>
            <label className="block text-sm font-bold text-white mb-2">Why or why not?</label>
            <textarea
              value={formData.whyOrWhyNot}
              onChange={(e) => setFormData({ ...formData, whyOrWhyNot: e.target.value })}
              placeholder="Help us understand your decision..."
              rows={3}
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#E8FF00]"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-[#E8FF00] text-black text-sm font-bold rounded-lg hover:bg-opacity-90 transition-colors"
            disabled={!formData.productName || formData.rating === 0 || !formData.writtenResponse || !formData.emotionalReaction || formData.wouldShare === null || formData.wouldBuy === null || !formData.whyOrWhyNot}
          >
            Submit Feedback
          </button>
        </form>

        <p className="text-xs text-gray-600 text-center mt-8">
          Your feedback is anonymous and helps us make better products.
        </p>
      </div>
    </div>
  )
}
