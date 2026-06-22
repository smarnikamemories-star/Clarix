import { useState } from 'react'
import { motion } from 'framer-motion'

interface Step4Props {
  onNext: (data: { examDate: string; dailyHours: number }) => void
}

const OnboardingStep4 = ({ onNext }: Step4Props) => {
  const [examDate, setExamDate] = useState('')
  const [dailyHours, setDailyHours] = useState<number | null>(null)

  const handleSubmit = () => {
    if (examDate && dailyHours) {
      onNext({ examDate, dailyHours })
    }
  }

  const weeksRemaining = examDate
    ? Math.ceil(
        (new Date(examDate).getTime() - new Date().getTime()) / (7 * 24 * 60 * 60 * 1000)
      )
    : 0

  return (
    <motion.div
      className="w-full min-h-full flex flex-col items-center justify-center px-6 py-12"
      style={{ backgroundColor: '#FAF8F4' }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.28 }}
    >
      <div className="max-w-sm w-full">
        <h2
          className="text-2xl font-bold mb-4 text-center"
          style={{ color: '#1C1C1E', fontFamily: 'Playfair Display' }}
        >
          One honest question.
        </h2>
        <p
          className="text-sm text-center mb-12 leading-relaxed"
          style={{ color: '#6B6B6B' }}
        >
          When is your exam, and how many hours can you genuinely commit daily? Not the number you wish you could — the real number.
        </p>

        <div className="mb-8">
          <label className="text-xs font-semibold uppercase tracking-wider block mb-2" style={{ color: '#9B9B9B' }}>
            Exam date
          </label>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="w-full p-3 rounded-base border-2 text-sm"
            style={{
              backgroundColor: '#FFFDF9',
              borderColor: examDate ? '#C9A84C' : '#E8E4DC',
              color: '#1C1C1E',
            }}
          />
        </div>

        <div className="mb-8">
          <label className="text-xs font-semibold uppercase tracking-wider block mb-3" style={{ color: '#9B9B9B' }}>
            Daily hours
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((hours) => (
              <motion.button
                key={hours}
                onClick={() => setDailyHours(hours)}
                className="py-2 rounded-xs text-sm font-semibold transition-all"
                style={{
                  backgroundColor: dailyHours === hours ? '#C9A84C' : '#FFFDF9',
                  color: dailyHours === hours ? '#1C1C1E' : '#1C1C1E',
                  border: dailyHours === hours ? 'none' : '1.5px solid #E8E4DC',
                }}
                whileTap={{ scale: 0.95 }}
              >
                {hours}{hours === 5 ? '+' : ''} hr
              </motion.button>
            ))}
          </div>
        </div>

        {examDate && dailyHours && (
          <motion.p
            className="text-sm text-center mb-12 leading-relaxed"
            style={{ color: '#4A7C6F' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Your Clarix plan covers {weeksRemaining} weeks at {dailyHours} hours daily. That is enough time.
          </motion.p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!examDate || !dailyHours}
          className="w-full py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 disabled:opacity-50"
          style={{
            backgroundColor: '#C9A84C',
            color: '#1C1C1E',
          }}
          aria-label="Build my plan"
        >
          Build my plan →
        </button>
      </div>
    </motion.div>
  )
}

export default OnboardingStep4
