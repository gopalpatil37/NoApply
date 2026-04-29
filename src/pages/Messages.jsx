import { useState } from 'react'
import { conversations } from '../data/profiles'

export default function Messages() {
  const [activeId, setActiveId] = useState('1')
  const [msgInput, setMsgInput] = useState('')
  const [allConvs, setAllConvs] = useState(conversations)

  const active = allConvs.find(c => c.id === activeId)

  const sendMsg = () => {
    if (!msgInput.trim()) return
    const newMsg = { id: Date.now(), from: 'me', text: msgInput.trim(), time: 'Just now' }
    setAllConvs(prev => prev.map(c =>
      c.id === activeId ? { ...c, messages: [...c.messages, newMsg], preview: msgInput.trim() } : c
    ))
    setMsgInput('')
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6">
        <h1 className="font-sora text-3xl font-bold text-gray-900 tracking-tight mb-1">Messages</h1>
        <p className="text-gray-500">Companies reach out here. You're in control.</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm flex" style={{ height: '560px' }}>
        {/* Sidebar */}
        <div className="w-72 border-r border-gray-100 flex flex-col shrink-0">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900 text-sm">Conversations</h3>
          </div>
          <div className="p-3 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg outline-none bg-gray-50 placeholder:text-gray-400 focus:border-accent"
            />
          </div>
          <div className="overflow-y-auto flex-1">
            {allConvs.map(conv => (
              <div
                key={conv.id}
                onClick={() => setActiveId(conv.id)}
                className={`px-4 py-3.5 cursor-pointer border-b border-gray-50 transition-colors ${
                  activeId === conv.id ? 'bg-accent-light' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-sm text-gray-900">{conv.company}</span>
                  <span className="text-xs text-gray-400">{conv.time}</span>
                </div>
                <div className="text-xs text-gray-400 truncate">{conv.preview}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main */}
        {active && (
          <div className="flex-1 flex flex-col min-w-0">
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-sora font-bold text-xs shrink-0 ${active.avatarColor}`}>
                {active.initials}
              </div>
              <div>
                <div className="font-semibold text-sm text-gray-900">{active.company}</div>
                <div className="text-xs text-gray-400">{active.role}</div>
              </div>
              <div className="ml-auto flex gap-2">
                <button className="btn-outline btn-sm text-xs">Schedule Call</button>
                <button className="btn-outline btn-sm text-xs">View Company</button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {active.messages.map(msg => (
                <div key={msg.id} className={`flex flex-col ${msg.from === 'me' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.from === 'me'
                      ? 'bg-accent text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-xs text-gray-400 mt-1 px-1">
                    {msg.from === 'me' ? 'You' : active.company} · {msg.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={msgInput}
                onChange={e => setMsgInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMsg()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/10"
              />
              <button
                onClick={sendMsg}
                className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center hover:bg-accent-dark transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M13 2L2 7l4 2 2 4 5-11z" fill="white" /></svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
