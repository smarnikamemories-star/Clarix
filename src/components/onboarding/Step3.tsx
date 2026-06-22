import { useState } from 'react'
import { motion } from 'framer-motion'

interface Step3Props {
  onNext: (data: { examTarget: string; examCategory: string }) => void
}

const exams = {
  INDIA: [
    { name: 'JEE Advanced', students: '250K+' },
    { name: 'JEE Mains', students: '1.2M+' },
    { name: 'NEET UG', students: '1.8M+' },
    { name: 'UPSC Civil Services', students: '750K+' },
    { name: 'CAT', students: '240K+' },
    { name: 'GATE', students: '850K+' },
    { name: 'Class 12 Boards', students: '2.5M+' },
    { name: 'Class 10 Boards', students: '2.8M+' },
    { name: 'CLAT', students: '60K+' },
    { name: 'NDA', students: '250K+' },
  ],
  'GLOBAL ENGLISH': [
    { name: 'SAT', students: '2.1M+' },
    { name: 'ACT', students: '1.3M+' },
    { name: 'GRE', students: '500K+' },
    { name: 'GMAT', students: '250K+' },
    { name: 'IELTS', students: '4.5M+' },
    { name: 'TOEFL', students: '1.2M+' },
    { name: 'A-Levels', students: '600K+' },
    { name: 'GCSE', students: '800K+' },
    { name: 'AP Exams', students: '3.2M+' },
  ],
}

const OnboardingStep3 = ({ onNext }: Step3Props) => {
  const [selected, setSelected] = useState<string | null>(null)
  const [customExam, setCustomExam] = useState('')
  const [showCustom, setShowCustom] = useState(false)

  const handleSelect = (exam: string) => {
    setSelected(exam)
    setShowCustom(false)
  }

  const handleSubmit = () => {
    const exam = showCustom ? customExam : selected
    if (exam) {
      onNext({ examTarget: exam, examCategory: 'Custom' })
    }
  }

  return (
    <motion.div
      className="w-full min-h-full px-6 py-12"
      style={{ backgroundColor: '#FAF8F4' }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.28 }}
    >
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-2xl font-bold mb-2 text-center"
          style={{ color: '#1C1C1E', fontFamily: 'Playfair Display' }}
        >
          Which exam are you preparing for?
        </h2>
        <p className="text-xs text-center mb-12" style={{ color: '#9B9B9B' }}>
          Select your exam. If it is not listed, describe it below.
        </p>

        <div className="space-y-8 mb-12">
          {Object.entries(exams).map(([region, regionExams]) => (
            <div key={region}>
              <p
                className="text-xs font-bold uppercase tracking-wider mb-3"
                style={{ color: '#9B9B9B' }}
              >
                {region}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {regionExams.map((exam) => (
                  <motion.button
                    key={exam.name}
                    onClick={() => handleSelect(exam.name)}
                    className="p-4 rounded-base border-2 transition-all text-left"
                    style={{
                      backgroundColor:
                        selected === exam.name ? '#F5EDD4' : '#FFFDF9',
                      borderColor:
                        selected === exam.name ? '#C9A84C' : '#E8E4DC',
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <p className="font-semibold text-sm" style={{ color: '#1C1C1E' }}>
                      {exam.name}
                    </p>
                    <p className="text-xs" style={{ color: '#9B9B9B' }}>
                      {exam.students}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {!showCustom && (
          <button
            onClick={() => setShowCustom(true)}
            className="text-sm mb-8 transition-all"
            style={{ color: '#C9A84C' }}
          >
            My exam isn't listed →
          </button>
        )}

        {showCustom && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            <input
              type="text"
              value={customExam}
              onChange={(e) => setCustomExam(e.target.value)}
              placeholder="Describe your exam"
              className="w-full p-3 rounded-base border-2 mb-4"
              style={{
                backgroundColor: '#FFFDF9',
                borderColor: customExam ? '#C9A84C' : '#E8E4DC',
                color: '#1C1C1E',
              }}
            />
          </motion.div>
        )}

        <button
          onClick={handleSubmit}
          disabled={!selected && !customExam}
          className="w-full py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 disabled:opacity-50"
          style={{
            backgroundColor: '#C9A84C',
            color: '#1C1C1E',
          }}
          aria-label="This is my exam"
        >
          This is my exam →
        </button>
      </div>
    </motion.div>
  )
}

export default OnboardingStep3
