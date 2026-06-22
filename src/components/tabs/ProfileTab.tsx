import { useAppStore } from '../../store/appStore'
import { motion } from 'framer-motion'

const ProfileTab = () => {
  const { name, examTarget, daysActive, streak } = useAppStore()

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <div className="w-full px-6 py-6" style={{ backgroundColor: '#FAF8F4' }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {/* Profile header */}
        <div className="text-center mb-12">
          <div
            className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold"
            style={{ backgroundColor: '#C9A84C', color: '#1C1C1E' }}
          >
            {initials}
          </div>
          <h1
            className="text-2xl font-bold mb-1"
            style={{ color: '#1C1C1E', fontFamily: 'Playfair Display' }}
          >
            {name}
          </h1>
          <p className="text-xs font-bold uppercase" style={{ color: '#C9A84C' }}>
            {examTarget}
          </p>
          <p className="text-sm" style={{ color: '#9B9B9B' }}>
            Day {daysActive} with Clarix
          </p>
        </div>

        {/* Goal card */}
        <motion.div
          className="rounded-lg p-6 mb-8"
          style={{
            backgroundColor: '#1C1C1E',
            border: '1px solid #C9A84C',
            borderLeft: '3px solid #C9A84C',
          }}
        >
          <p className="text-xs font-bold uppercase mb-2" style={{ color: '#C9A84C' }}>
            Your target
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: '#FAF8F4', fontFamily: 'Playfair Display' }}
          >
            Prepare for {examTarget} and eliminate your error patterns to maximize your score.
          </p>
        </motion.div>

        {/* Settings list */}
        <div className="rounded-lg" style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E4DC' }}>
          {[
            { label: 'Update my exam target', icon: '✏️' },
            { label: 'Daily reminder time', icon: '🔔' },
            { label: 'Notification preferences', icon: '⚙️' },
            { label: 'Share my progress', icon: '📤' },
            { label: 'Privacy & data', icon: '🔒' },
            { label: 'Reset Clarix', icon: '🔄' },
          ].map((item, idx) => (
            <motion.button
              key={item.label}
              className="w-full flex items-center justify-between p-4 transition-colors border-b last:border-b-0"
              style={{
                borderColor: '#E8E4DC',
              }}
              whileHover={{ backgroundColor: '#F0EDE7' }}
            >
              <div className="flex items-center gap-3">
                <span>{item.icon}</span>
                <span className="text-sm font-semibold" style={{ color: '#1C1C1E' }}>
                  {item.label}
                </span>
              </div>
              <span style={{ color: '#C9A84C' }}>›</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default ProfileTab
