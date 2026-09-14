'use client'

import { useState, useRef, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Send, Sparkles, User, Loader2 } from 'lucide-react'

type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTED_PROMPTS = [
  "Build me a casual college outfit.",
  "Something for a first date.",
  "Give me a streetwear look under ₹3000.",
  "What's trending right now?"
]

export default function AIStylistPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hey there. I'm Fashionix AI, your personal stylist. Tell me your vibe, your budget, or the occasion, and I'll curate the perfect look for you."
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e?: React.FormEvent, promptOverride?: string) => {
    e?.preventDefault()
    
    const textToSend = promptOverride || input
    if (!textToSend.trim() || isLoading) return

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: textToSend }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/ai-stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: textToSend,
          conversationHistory: messages.filter(m => m.id !== 'welcome')
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessages(prev => [
          ...prev, 
          { id: (Date.now() + 1).toString(), role: 'assistant', content: data.message }
        ])
      } else {
        throw new Error(data.error || 'Failed to get response')
      }
    } catch (error) {
      console.error(error)
      setMessages(prev => [
        ...prev, 
        { id: (Date.now() + 1).toString(), role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Let's try again in a moment." }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-background)]">
      <Navbar />
      
      <main className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <div className="text-center mb-8">
          <Sparkles className="h-8 w-8 mx-auto text-[var(--color-accent)] mb-4" />
          <h1 className="font-editorial text-4xl mb-2">Fashionix AI</h1>
          <p className="text-[var(--color-foreground-muted)]">Your personal digital stylist.</p>
        </div>

        {/* Chat Window */}
        <div className="flex-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl shadow-sm flex flex-col overflow-hidden h-[60vh] min-h-[500px]">
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[85%] sm:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  
                  {/* Avatar */}
                  <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                    msg.role === 'assistant' 
                      ? 'bg-[var(--color-foreground)] text-[var(--color-background)]' 
                      : 'bg-gray-100 text-gray-500'
                  } ${msg.role === 'user' ? 'ml-3' : 'mr-3'}`}>
                    {msg.role === 'assistant' ? <Sparkles className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </div>
                  
                  {/* Bubble */}
                  <div className={`rounded-2xl px-5 py-4 text-sm ${
                    msg.role === 'user' 
                      ? 'bg-gray-100 text-black rounded-tr-none' 
                      : 'bg-[var(--color-foreground)] text-[var(--color-background)] rounded-tl-none leading-relaxed'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex max-w-[85%] flex-row">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-[var(--color-foreground)] text-[var(--color-background)] flex items-center justify-center mr-3">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl px-5 py-4 bg-[var(--color-foreground)] text-[var(--color-background)] rounded-tl-none">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts (only show if few messages) */}
          {messages.length <= 3 && (
            <div className="px-6 pb-4">
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_PROMPTS.map((prompt, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSubmit(undefined, prompt)}
                    className="text-xs border border-[var(--color-border)] rounded-full px-3 py-1.5 text-[var(--color-foreground-muted)] hover:border-black hover:text-black transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-[var(--color-border)]">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your stylist..."
                className="flex-1 rounded-full border border-[var(--color-border)] bg-gray-50 px-6 py-4 text-sm focus:border-black focus:ring-black focus:outline-none"
                disabled={isLoading}
              />
              <button 
                type="submit"
                disabled={isLoading || !input.trim()}
                className="flex items-center justify-center rounded-full bg-[var(--color-foreground)] h-12 w-12 text-[var(--color-background)] hover:bg-[var(--color-foreground-muted)] transition-colors disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
                <span className="sr-only">Send</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
