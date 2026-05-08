import { useState } from 'react'
import BottomNav, { SectionTabs } from '../BottomNav'
import { chatMessages as initial, chatSuggestions } from '../../data/mockData'

const INSIGHT_TABS = [
  { id: 'insights', label: 'AI Insight' },
  { id: 'chat', label: 'Ask Nura' },
]

export default function Chat({ onNavigate }) {
  const [messages, setMessages] = useState(initial)
  const [input, setInput] = useState('')

  const send = (text) => {
    if (!text.trim()) return
    const next = [...messages, { from: 'user', text }]
    setMessages(next)
    setInput('')
    // Auto-reply for prototype demo
    setTimeout(() => {
      setMessages([
        ...next,
        {
          from: 'nura',
          text: "Good question. I've added that to your notes — you'll see it reflected in the next insight update.",
        },
      ])
    }, 700)
  }

  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-5 pb-3" style={{ borderBottom: '1px solid #EDE6DF' }}>
        <div className="flex items-center justify-between">
          <button onClick={() => onNavigate('insights')} className="text-xs font-medium" style={{ color: '#A8A29E' }}>
            ← AI Insight
          </button>
          <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#E4572E' }}>
            Ask Nura
          </span>
        </div>
        <h2 className="font-display text-2xl font-bold mt-2" style={{ color: '#1F2A44' }}>
          Chat with Nura
        </h2>
        <p className="text-xs mt-1" style={{ color: '#A8A29E' }}>
          Ask about patterns · plain-language explanations
        </p>
      </div>

      <SectionTabs tabs={INSIGHT_TABS} current="chat" onNavigate={onNavigate} />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-3">
        {messages.map((m, i) => {
          const isNura = m.from === 'nura'
          return (
            <div key={i} className={`flex ${isNura ? 'justify-start' : 'justify-end'}`}>
              <div
                className="max-w-[80%] rounded-2xl px-3.5 py-2.5"
                style={{
                  background: isNura ? '#EDE6DF' : '#E4572E',
                  color: isNura ? '#1F2A44' : '#F7F3EF',
                  borderTopLeftRadius: isNura ? 6 : 16,
                  borderTopRightRadius: isNura ? 16 : 6,
                }}
              >
                {isNura && (
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: '#E4572E' }}>
                    Nura
                  </p>
                )}
                <p className="text-sm leading-relaxed">{m.text}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Suggestion chips */}
      <div className="flex-shrink-0 px-4 pb-2 flex gap-2 overflow-x-auto phone-scroll">
        {chatSuggestions.map((s) => (
          <button
            key={s}
            onClick={() => {
              if (s === 'Add to pre-visit summary') onNavigate('appointment')
              else send(s)
            }}
            className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 transition-opacity active:opacity-70"
            style={{ background: '#F7F3EF', color: '#4A2C2A', border: '1px solid #EDE6DF' }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => { e.preventDefault(); send(input) }}
        className="flex-shrink-0 flex items-center gap-2 px-4 py-3"
        style={{ borderTop: '1px solid #EDE6DF' }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Nura anything…"
          className="flex-1 rounded-full px-4 py-2.5 text-sm outline-none"
          style={{ background: '#EDE6DF', color: '#1F2A44', fontFamily: 'Inter, sans-serif' }}
        />
        <button
          type="submit"
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: '#E4572E', color: '#F7F3EF' }}
          aria-label="Send"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="13 6 19 12 13 18" />
          </svg>
        </button>
      </form>

      <BottomNav current="chat" onNavigate={onNavigate} />
    </div>
  )
}
