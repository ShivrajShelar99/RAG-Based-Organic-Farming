'use client'
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

type Message = { id: string, role: 'user' | 'assistant', text: string }

type RagAssistantProps = {
  open: boolean
  onClose: () => void
}

export default function RagAssistant({ open, onClose }: RagAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    const userMsg: Message = { id: String(Date.now()), role: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/rag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text })
      })
      const data = await res.json()
      const answer = res.ok ? (data?.answer || 'No answer') : (data?.error || 'Error')
      const botMsg: Message = { id: 'a-' + Date.now(), role: 'assistant', text: String(answer) }
      setMessages(prev => [...prev, botMsg])
    } catch (e) {
      setMessages(prev => [...prev, { id: 'err-' + Date.now(), role: 'assistant', text: 'Network error. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Scrim */}
      <div
        className={clsx('fixed inset-0 z-40 transition-opacity', open ? 'bg-black/40 opacity-100' : 'pointer-events-none opacity-0')}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={clsx(
          'fixed z-50 right-0 top-20 bottom-4 w-[360px] sm:w-[380px] max-w-[96vw] transition-transform',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="h-full mr-4 rounded-2xl bg-neutral-900 text-neutral-100 shadow-2xl border border-neutral-800 flex flex-col overflow-hidden">
          <div className="px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">RAG Assistant</div>
              <div className="text-xs text-white/80">Hugging Face powered</div>
            </div>
            <button onClick={onClose} className="text-white/90 hover:text-white">✕</button>
          </div>

          <div className="flex-1 p-4 overflow-auto space-y-3">
            {messages.length === 0 && (
              <div className="text-sm text-neutral-400">
                Ask anything about our products, growing, storage, or plant health.
              </div>
            )}
            {messages.map(m => (
              <div key={m.id} className={m.role === 'user' ? 'text-right' : 'text-left'}>
                <div className={clsx('inline-block max-w-[78%] rounded-lg px-3 py-2', m.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-neutral-800 text-neutral-100')}>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{m.text}</div>
                </div>
              </div>
            ))}
            {loading && <div className="text-sm text-neutral-400">Thinking…</div>}
            <div ref={endRef} />
          </div>

          <div className="border-t border-neutral-800 p-3 bg-neutral-900">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') send() }}
                placeholder="Type your question…"
                className="flex-1 rounded-md border border-neutral-700 bg-neutral-800 text-neutral-100 placeholder-neutral-400 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button onClick={send} disabled={loading} className="bg-emerald-600 hover:bg-emerald-500 px-4 rounded-md text-white text-sm disabled:opacity-60">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}


