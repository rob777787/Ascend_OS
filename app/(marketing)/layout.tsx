import { Chatbot } from '@/components/marketing/chatbot'
import { MarketingNav } from '@/components/marketing/nav'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen text-white">
      <MarketingNav />
      {children}
      <Chatbot />
    </div>
  )
}
