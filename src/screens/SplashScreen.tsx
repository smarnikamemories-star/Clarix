import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const SplashScreen = () => {
  const [showTagline, setShowTagline] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setShowTagline(true), 800)
    const timer2 = setTimeout(() => setShowSubtitle(true), 1200)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: '#1C1C1E' }}>
      <div className="text-center">
        {/* Logo "C" */}
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          className="mx-auto mb-8"
          style={{ filter: 'drop-shadow(0 4px 20px rgba(201,168,76,0.25))' }}
        >
          <motion.path
            d="M 50 10 Q 30 10 30 32 Q 30 54 50 54"
            stroke="#C9A84C"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
        </svg>

        {/* Clarix text */}
        <motion.h1
          className="text-4xl font-bold"
          style={{ color: '#FAF8F4', fontFamily: 'Playfair Display' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: showTagline ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          Clarix
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-sm mt-6 max-w-xs"
          style={{ color: 'rgba(250, 248, 244, 0.7)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: showSubtitle ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          We don't show you what you got wrong. We show you why.
        </motion.p>
      </div>
    </div>
  )
}

export default SplashScreen
