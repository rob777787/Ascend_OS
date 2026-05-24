'use client'

import { FormEvent, useMemo, useState } from 'react'
import { Bot, Send } from 'lucide-react'
import { ChatMessage } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface ChatResponse {
  message: string
  stage: string
  score: number
  history: ChatMessage[]
}

export function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hi, I'm Aria. What kind of AI or automation challenge are you exploring?",
      timestamp: new Date().toISOString(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [score, setScore] = useState(0)

  const stageLabel = useMemo(() => {
    if (score >= 70) return 'High intent'
    if (score >= 35) return 'Qualified'
    return 'Discovery'
  }, [score])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = input.trim()
    if (!message || isLoading) return

    const optimisticHistory: ChatMessage[] = [
      ...messages,
      { role: 'user', content: message, timestamp: new Date().toISOString() },
    ]
    setMessages(optimisticHistory)
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: messages }),
      })

      if (!response.ok) throw new Error('Unable to contact Aria')

      const data = (await response.json()) as ChatResponse
      setMessages(data.history)
      setScore(data.score)
    } catch {
      setMessages([
        ...optimisticHistory,
        {
          role: 'assistant',
          content: "I had trouble responding just now. Please try again, and we'll keep going.",
          timestamp: new Date().toISOString(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="glass fixed bottom-5 right-5 z-50 hidden w-[380px] overflow-hidden rounded-3xl shadow-glow lg:block">
      <div className="flex items-center justify-between border-b border-white/10 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Bot className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold">Aria</p>
            <p className="text-xs text-white/50">AI lead qualifier</p>
          </div>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">{stageLabel}</span>
      </div>
      <div className="h-80 space-y-3 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={`${message.timestamp}-${index}`}
            className={cn(
              'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6',
              message.role === 'user'
                ? 'ml-auto bg-primary text-primary-foreground'
                : 'bg-white/10 text-white/80'
            )}
          >
            {message.content}
          </div>
        ))}
      </div>
      <form onSubmit={onSubmit} className="flex gap-2 border-t border-white/10 p-4">
        <Input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Tell Aria what you need..."
          disabled={isLoading}
        />
        <Button type="submit" size="icon" disabled={isLoading}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  )
}
