import { motion } from 'framer-motion'

interface Step1Props {
  onNext: () => void
}

const OnboardingStep1 = ({ onNext }: Step1Props) => {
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
        <div className="mb-12">
          <h1
            className="text-5xl font-bold mb-8 leading-tight"
            style={{ color: '#FAF8F4', fontFamily: 'Playfair Display' }}
          >
            The exam isn't the problem. Finding exactly why you fail — that is.
          </h1>
          <p
            className="text-sm leading-relaxed"
            style={{ color: 'rgba(250, 248, 244, 0.7)' }}
          >
            Clarix analyses how your brain makes mistakes — not just which questions you get wrong. Then it fixes the exact pattern causing them.
          </p>
        </div>

        <button
          onClick={onNext}
          className="w-full py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
          style={{
            backgroundColor: '#C9A84C',
            color: '#1C1C1E',
            boxShadow: '0 4px 20px rgba(201,168,76,0.25)',
          }}
          aria-label="Begin my analysis"
        >
          Begin my analysis →
        </button>
      </div>
    </motion.div>
  )
}

export default OnboardingStep1
