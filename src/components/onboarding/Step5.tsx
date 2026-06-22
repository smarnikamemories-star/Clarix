import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '../../store/appStore'

interface Step5Props {
  onNext: () => void
}

const OnboardingStep5 = ({ onNext }: Step5Props) => {
  const [count, setCount] = useState(0)
  const [complete, setComplete] = useState(false)
  const { name } = useAppStore()

  useEffect(() => {
    if (count < 100) {
      const timer = setTimeout(() => setCount(count + 1), 12)
      return () => clearTimeout(timer)
    } else {
      setTimeout(() => setComplete(true), 200)
    }
  }, [count])

  return (
    <motion.div
      className="w-full h-full flex flex-col items-center justify-center px-6 py-12"
      style={{ backgroundColor: '#1C1C1E' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.28 }}
    >
      <div className="text-center">
        {/* Diagnostic circle with animated arc */}
        <div className="mb-8 relative w-40 h-40 mx-auto">
          <svg width="160" height="160" viewBox="0 0 160 160" className="w-full h-full">
            {/* Track */}
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="rgba(250, 248, 244, 0.1)"
              strokeWidth="8"
            />
            {/* Animated arc */}
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="#C9A84C"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="439.8"
              strokeDashoffset={439.8}
              animate={{ strokeDashoffset: 439.8 - (439.8 * count) / 100 }}
              transition={{ duration: 0.05 }}
              style={{
                filter: complete ? 'drop-shadow(0 0 8px rgba(201,168,76,0.6))' : 'none',
              }}
            />
          </svg>
          {/* Center counter */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-5xl font-bold"
              style={{ color: '#FAF8F4', fontFamily: 'Playfair Display' }}
            >
              {count}
            </span>
          </div>
        </div>

        {/* Loading text */}
        <motion.p
          className="text-sm mb-8"
          style={{ color: 'rgba(250, 248, 244, 0.7)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: count > 20 ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        >
          Preparing your personalised diagnostic...
        </motion.p>

        {/* Complete state */}
        {complete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <p
              className="text-lg font-semibold mb-8"
              style={{ color: '#FAF8F4' }}
            >
              Your analysis is ready, {name}.
            </p>
            <button
              onClick={onNext}
              className="px-8 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
              style={{
                backgroundColor: '#C9A84C',
                color: '#1C1C1E',
              }}
              aria-label="Start my diagnostic"
            >
              Start my diagnostic →
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default OnboardingStep5
