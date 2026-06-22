import { useState } from 'react'
import { motion } from 'framer-motion'

const PracticeTab = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const questions = [
    {
      id: 1,
      text: "Solve for x: 2x + 5 = 13",
      options: [
        { id: 'A', text: 'x = 4' },
        { id: 'B', text: 'x = 5' },
        { id: 'C', text: 'x = 6' },
        { id: 'D', text: 'x = 7' },
      ],
      correct: 'A',
      difficulty: 'Foundation',
    },
  ]

  const question = questions[currentQuestion]

  return (
    <div className="w-full px-6 py-6" style={{ backgroundColor: '#FAF8F4' }}>
      {/* Header */}
      <motion.div
        className="sticky top-0 z-10 mb-6 p-4 rounded-lg flex justify-between items-center"
        style={{ backgroundColor: '#1C1C1E' }}
      >
        <div>
          <p className="text-xs font-bold uppercase" style={{ color: '#C9A84C' }}>
            Targeting
          </p>
          <p className="text-sm font-semibold" style={{ color: '#FAF8F4' }}>
            Arithmetic errors
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs" style={{ color: 'rgba(250, 248, 244, 0.7)' }}>
            Problem {currentQuestion + 1} of 15
          </p>
        </div>
      </motion.div>

      {/* Pattern context */}
      <motion.div
        className="mb-6 p-3 rounded-xs"
        style={{ backgroundColor: '#F5EDD4' }}
      >
        <p className="text-xs font-bold uppercase" style={{ color: '#C9A84C' }}>
          Targeting
        </p>
        <p className="text-sm font-semibold" style={{ color: '#1C1C1E' }}>
          Arithmetic errors under pressure
        </p>
      </motion.div>

      {/* Question card */}
      <motion.div
        className="rounded-lg p-6 mb-6"
        style={{ backgroundColor: '#FFFDF9', boxShadow: '0 4px 24px rgba(28,28,30,0.08)' }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-xs font-bold uppercase mb-2" style={{ color: '#C9A84C' }}>
          Q{question.id}
        </p>
        <p className="text-sm mb-6" style={{ color: '#1C1C1E', fontFamily: 'Playfair Display', lineHeight: '1.65' }}>
          {question.text}
        </p>

        {/* Answer options */}
        <div className="space-y-2">
          {question.options.map((option) => (
            <motion.button
              key={option.id}
              onClick={() => {
                setSelectedAnswer(option.id)
                setShowExplanation(true)
              }}
              className="w-full p-3 rounded-sm text-left transition-all border-2"
              style={{
                backgroundColor:
                  selectedAnswer === option.id ? '#F5EDD4' : '#FFFDF9',
                borderColor:
                  selectedAnswer === option.id ? '#C9A84C' : '#E8E4DC',
                color: '#1C1C1E',
              }}
              whileHover={{ backgroundColor: '#F0EDE7' }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-semibold text-sm mr-2" style={{ color: '#C9A84C' }}>
                {option.id}
              </span>
              <span className="text-sm">{option.text}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Explanation */}
      {showExplanation && (
        <motion.div
          className="rounded-lg p-6 mb-6 space-y-4"
          style={{
            backgroundColor:
              selectedAnswer === question.correct ? '#E8F4F0' : '#FAF0EC',
            border: `1px solid ${selectedAnswer === question.correct ? '#4A7C6F' : '#C1654A'}`,
            borderLeft: `3px solid ${
              selectedAnswer === question.correct ? '#4A7C6F' : '#C1654A'
            }`,
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div>
            <p
              className="text-xs font-bold uppercase mb-2"
              style={{
                color:
                  selectedAnswer === question.correct ? '#4A7C6F' : '#C1654A',
              }}
            >
              {selectedAnswer === question.correct ? 'CORRECT' : 'THE EXACT ERROR'}
            </p>
            <p className="text-sm" style={{ color: '#1C1C1E' }}>
              {selectedAnswer === question.correct
                ? 'Clean arithmetic through all steps.'
                : 'You made an error in your calculation.'
              }
            </p>
          </div>

          {selectedAnswer !== question.correct && (
            <>
              <div>
                <p
                  className="text-xs font-bold uppercase mb-2"
                  style={{ color: '#C9A84C' }}
                >
                  THE FIX
                </p>
                <p className="text-sm" style={{ color: '#1C1C1E' }}>
                  Double-check each calculation step before moving forward.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase mb-2" style={{ color: '#1C1C1E' }}>
                  CORRECT SOLUTION
                </p>
                <p className="text-sm" style={{ color: '#1C1C1E' }}>
                  2x + 5 = 13 → 2x = 8 → x = 4
                </p>
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* Navigation */}
      {selectedAnswer && (
        <motion.button
          onClick={() => {
            setCurrentQuestion((prev) => Math.min(prev + 1, questions.length - 1))
            setSelectedAnswer(null)
            setShowExplanation(false)
          }}
          className="w-full py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
          style={{
            backgroundColor: '#C9A84C',
            color: '#1C1C1E',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Next →
        </motion.button>
      )}
    </div>
  )
}

export default PracticeTab
