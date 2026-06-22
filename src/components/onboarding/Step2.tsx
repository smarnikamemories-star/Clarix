import { useState } from 'react'
import { motion } from 'framer-motion'

interface Step2Props {
  onNext: (name: string) => void
}

const OnboardingStep2 = ({ onNext }: Step2Props) => {
  const [name, setName] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = () => {
    if (name.length < 2) {
      setError(true)
      setTimeout(() => setError(false), 500)
      return
    }
    onNext(name)
  }

  return (
    <motion.div
      className="w-full h-full flex flex-col items-center justify-center px-6 py-12"
      style={{ backgroundColor: '#1C1C1E' }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.28 }}
    >
      <div className="max-w-sm w-full text-center">
        <h2
          className="text-3xl font-bold mb-2"
          style={{ color: '#FAF8F4', fontFamily: 'Playfair Display' }}
        >
          First — what should I call you?
        </h2>
        <p
          className="text-xs mb-12"
          style={{ color: 'rgba(250, 248, 244, 0.4)' }}
        >
          Just your first name. Everything in Clarix is private.
        </p>

        <div className="mb-6">
          <motion.input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Your first name"
            className="w-full h-14 px-4 rounded-lg text-base font-medium transition-all"
            style={{
              backgroundColor: 'rgba(250, 248, 244, 0.08)',
              border: error
                ? '1.5px solid #C1654A'
                : '1.5px solid rgba(250, 248, 244, 0.15)',
              color: '#FAF8F4',
            }}
            animate={error ? { x: [0, -5, 5, -5, 0] } : {}}
            transition={{ duration: 0.3 }}
            aria-label="Your first name"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
          style={{
            backgroundColor: '#C9A84C',
            color: '#1C1C1E',
          }}
          aria-label="Continue"
        >
          Continue →
        </button>
      </div>
    </motion.div>
  )
}

export default OnboardingStep2
