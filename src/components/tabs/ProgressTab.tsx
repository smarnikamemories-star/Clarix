import { useAppStore } from '../../store/appStore'
import { motion } from 'framer-motion'

const ProgressTab = () => {
  const { daysActive, streak, errorPatterns, momentum } = useAppStore()

  return (
    <div className="w-full px-6 py-6" style={{ backgroundColor: '#FAF8F4' }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2
          className="text-2xl font-bold mb-2"
          style={{ color: '#1C1C1E', fontFamily: 'Playfair Display' }}
        >
          Your journey
        </h2>
        <p className="text-xs mb-8" style={{ color: 'rgba(250, 248, 244, 0.7)' }}>
          Day {daysActive} of building something that lasts.
        </p>

        {/* Trajectory card */}
        <div
          className="rounded-lg p-6 mb-8"
          style={{
            backgroundColor: '#FFFDF9',
            border: '2px solid #C9A84C',
            borderTop: '2px solid #C9A84C',
          }}
        >
          <p className="text-xs font-bold uppercase" style={{ color: '#C9A84C' }}>
            Score projection
          </p>
          <p
            className="text-4xl font-bold my-2"
            style={{ color: '#1C1C1E', fontFamily: 'Playfair Display' }}
          >
            75–85 marks
          </p>
          <p className="text-sm mb-4 leading-relaxed" style={{ color: '#6B6B6B' }}>
            At your current improvement rate. Your exam is in 45 days.
          </p>
          <p className="text-sm" style={{ color: '#4A7C6F', fontWeight: '600' }}>
            Eliminating your top error pattern alone adds approximately +12 marks.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { label: 'Streak', value: streak, icon: '🔥' },
            { label: 'Days active', value: daysActive, icon: '📅' },
            { label: 'Momentum', value: momentum, icon: '📈' },
            { label: 'Patterns fixed', value: 1, icon: '✅' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className="rounded-xs p-4"
              style={{
                backgroundColor: '#FFFDF9',
                boxShadow: '0 4px 24px rgba(28,28,30,0.08)',
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <p className="text-2xl font-bold" style={{ color: '#1C1C1E', fontFamily: 'Playfair Display' }}>
                {stat.value}
              </p>
              <p className="text-xs" style={{ color: '#9B9B9B' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Error patterns */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: '#1C1C1E' }}>
            Pattern improvement
          </p>
          {errorPatterns.length > 0 ? (
            errorPatterns.map((pattern) => (
              <motion.div
                key={pattern.id}
                className="rounded-xs p-4 mb-3"
                style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E4DC' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-sm" style={{ color: '#1C1C1E' }}>
                      {pattern.name}
                    </p>
                    <p className="text-xs" style={{ color: '#9B9B9B' }}>
                      {pattern.subject}
                    </p>
                  </div>
                  <p
                    className="text-lg font-bold"
                    style={{
                      color:
                        pattern.errorRate < 20
                          ? '#4A7C6F'
                          : pattern.errorRate > 40
                          ? '#C1654A'
                          : '#C9A84C',
                    }}
                  >
                    {pattern.errorRate}%
                  </p>
                </div>
                <div
                  className="h-1 rounded-pill"
                  style={{
                    backgroundColor: '#E8E4DC',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${pattern.errorRate}%`,
                      backgroundColor:
                        pattern.errorRate < 20
                          ? '#4A7C6F'
                          : pattern.errorRate > 40
                          ? '#C1654A'
                          : '#C9A84C',
                      transition: 'width 800ms ease-out',
                    }}
                  />
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-sm" style={{ color: '#9B9B9B' }}>
              Complete the diagnostic to see your patterns.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default ProgressTab
