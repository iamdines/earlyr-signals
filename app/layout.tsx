import type { Metadata } from 'next'
import { Sidebar } from '@/components/Sidebar'
import './globals.css'

export const metadata: Metadata = {
  title: 'EARLYR SIGNALS',
  description: 'Brand intelligence platform for tracking emerging youth trends',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 ml-60 min-h-screen bg-[#0a0a0a]">
            <div className="p-8">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  )
}
