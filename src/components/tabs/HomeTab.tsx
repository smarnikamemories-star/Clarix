import { useAppStore } from '../../store/appStore'
import { motion } from 'framer-motion'

const HomeTab = () => {
  const { name, streak, momentum, examDate, dailyHours } = useAppStore()

  const getStreakMessage = () => {
    if (streak === 0) return "Today is Day 1. Begin here."
    if (streak === 1) return "You showed up. That is the whole game."
    if (streak === 3) return "3 days in. Most people quit before this."
    if (streak === 7) return "One week. You are building something real."
    if (streak === 14) return "Two weeks. You are not the same student who started."
    if (streak >= 30) return "30 days. This is rare. Keep going."
    return `${streak} days. Keep going.`
  }

  return (
    <div className="w-full px-6 py-6" style={{ backgroundColor: '#FAF8F4' }}>
      {/* Hero card with momentum ring */}
      <motion.div
        className="rounded-lg p-6 mb-8 flex items-center gap-6"
        style={{
          backgroundColor: '#1C1C1E',
          boxShadow: '0 4px 20px rgba(201,168,76,0.25)',
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Momentum ring */}
        <div className="relative w-24 h-24 flex-shrink-0">
          <svg width="90" height="90" viewBox="0 0 90 90" className="w-full h-full">
            <circle
              cx="45"
              cy="45"
              r="40"
              fill="none"
              stroke="rgba(250, 248, 244, 0.1)"
              strokeWidth="8"
            />
            <motion.circle
              cx="45"
              cy="45"
              r="40"
              fill="none"
              stroke="#C9A84C"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="251.3"
              strokeDashoffset={251.3}
              animate={{ strokeDashoffset: 251.3 - (251.3 * momentum) / 100 }}
              transition={{ duration: 1.4, ease: 'cubic-bezier(0.34,1.56,0.64,1)' }}
              initial={{ strokeDashoffset: 251.3 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-2xl font-bold"
              style={{ color: '#FAF8F4', fontFamily: 'Playfair Display' }}
            >
              {momentum}
            </span>
            <span className="text-xs font-bold uppercase" style={{ color: '#C9A84C' }}>
              Score
            </span>
          </div>
        </div>

        {/* Right side content */}
        <div className="flex-1">
          <p className="text-xs mb-1" style={{ color: 'rgba(250, 248, 244, 0.7)' }}>
            Good morning, {name}
          </p>
          <h3
            className="text-base font-bold mb-3 leading-tight line-clamp-2"
            style={{ color: '#FAF8F4', fontFamily: 'Playfair Display' }}
          >
            Ace your exam
          </h3>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
            style={{
              backgroundColor: 'rgba(201, 168, 76, 0.2)',
              border: '1px solid rgba(201, 168, 76, 0.3)',
              color: '#C9A84C',
            }}
          >
            🔥 {streak} day streak
          </div>
          <p className="text-xs mt-2" style={{ color: 'rgba(250, 248, 244, 0.4)' }}>
            {getStreakMessage()}
          </p>
        </div>
      </motion.div>

      {/* Daily check-in */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#1C1C1E' }}>
          Today's check-in
        </p>
        <div
          className="rounded-lg p-6"
          style={{
            backgroundColor: '#FFFDF9',
            border: '1px solid #E8E4DC',
            borderLeft: '3px solid #C9A84C',
          }}
        >
          <p className="text-xs font-bold uppercase mb-2" style={{ color: '#C9A84C' }}>
            Clarix Mentor
          </p>
          <p className="text-sm mb-4" style={{ color: '#1C1C1E', fontFamily: 'Playfair Display', lineHeight: '1.6' }}>
            How are you feeling about your progress so far?
          </p>
          <div className="space-y-2 mb-4">
            {['Great', 'Good', 'Neutral', 'Need help'].map((option) => (
              <button
                key={option}
                className="w-full py-2 px-3 rounded-xs text-sm font-medium transition-all text-left"
                style={{
                  backgroundColor: '#FFFDF9',
                  border: '1.5px solid #E8E4DC',
                  color: '#1C1C1E',
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="text-xs" style={{ color: '#9B9B9B' }}>or write freely</p>
        </div>
      </motion.div>

      {/* Focus today */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#1C1C1E' }}>
          Your focus today
        </p>
        <div
          className="rounded-lg p-6"
          style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E4DC' }}
        >
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-start gap-3 mb-4 last:mb-0">
              <input
                type="checkbox"
                className="mt-1.5"
                style={{ accentColor: '#4A7C6F' }}
              />
              <div className="flex-1">
                <p className="font-semibold text-sm" style={{ color: '#1C1C1E' }}>
                  Complete {i} practice problem
                </p>
                <p className="text-xs" style={{ color: '#9B9B9B' }}>
                  Focus on arithmetic errors
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default HomeTab
