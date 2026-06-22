import { useState } from 'react'
import { useAppStore } from '../../store/appStore'
import { motion } from 'framer-motion'

const MentorTab = () => {
  const [input, setInput] = useState('')
  const { name, chatHistory, addChatMessage } = useAppStore()

  const handleSend = () => {
    if (input.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        role: 'user' as const,
        content: input,
        timestamp: new Date().toISOString(),
      }
      addChatMessage(newMessage)
      setInput('')
    }
  }

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: '#FAF8F4' }}>
      {/* Header */}
      <motion.div
        className="sticky top-0 z-10 p-4"
        style={{ backgroundColor: '#1C1C1E' }}
      >
        <p className="text-xs font-bold uppercase" style={{ color: '#C9A84C' }}>
          Mentor
        </p>
        <p className="text-sm font-semibold" style={{ color: '#FAF8F4' }}>
          {name}'s mentor
        </p>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {/* Initial mentor message */}
        <motion.div
          className="flex justify-start"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className="max-w-xs rounded-lg p-4 text-sm leading-relaxed"
            style={{
              backgroundColor: '#FFFDF9',
              border: '1px solid #E8E4DC',
              color: '#1C1C1E',
              fontFamily: 'Playfair Display',
            }}
          >
            Hello {name}. I've mapped your diagnostic and I know what's costing you marks. Your biggest issue isn't the math itself — it's rushing through verification, which drains about 8 marks from your score. That is very fixable. Where do you want to start?
          </div>
        </motion.div>

        {/* Chat history */}
        {chatHistory.map((msg) => (
          <motion.div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div
              className="max-w-xs rounded-lg p-4 text-sm"
              style={{
                backgroundColor: msg.role === 'user' ? '#1C1C1E' : '#FFFDF9',
                border: msg.role === 'user' ? 'none' : '1px solid #E8E4DC',
                color: msg.role === 'user' ? '#FAF8F4' : '#1C1C1E',
              }}
            >
              {msg.content}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div
        className="p-4 border-t"
        style={{ borderColor: '#E8E4DC', backgroundColor: '#FFFDF9' }}
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 p-3 rounded-xs border-2 transition-all"
            style={{
              backgroundColor: '#F0EDE7',
              borderColor: input ? '#C9A84C' : '#E8E4DC',
              color: '#1C1C1E',
            }}
          />
          <button
            onClick={handleSend}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-105"
            style={{
              backgroundColor: '#1C1C1E',
              color: '#C9A84C',
            }}
            aria-label="Send message"
          >
            →
          </button>
        </div>
      </div>
    </div>
  )
}

export default MentorTab
