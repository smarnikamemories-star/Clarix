import { useState } from 'react'
import HomeTab from '../components/tabs/HomeTab'
import PracticeTab from '../components/tabs/PracticeTab'
import ProgressTab from '../components/tabs/ProgressTab'
import MentorTab from '../components/tabs/MentorTab'
import ProfileTab from '../components/tabs/ProfileTab'

type TabType = 'home' | 'practice' | 'progress' | 'mentor' | 'profile'

const MainApp = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home')

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: '#FAF8F4' }}>
      {/* Tab content */}
      <div className="flex-1 overflow-y-auto pb-16">
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'practice' && <PracticeTab />}
        {activeTab === 'progress' && <ProgressTab />}
        {activeTab === 'mentor' && <MentorTab />}
        {activeTab === 'profile' && <ProfileTab />}
      </div>

      {/* Bottom navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 h-16 border-t flex justify-around items-center"
        style={{
          backgroundColor: '#1C1C1E',
          borderColor: 'rgba(250, 248, 244, 0.1)',
        }}
      >
        {[
          { id: 'home', label: 'Home', icon: '🏠' },
          { id: 'practice', label: 'Practice', icon: '✏️' },
          { id: 'progress', label: 'Progress', icon: '📈' },
          { id: 'mentor', label: 'Mentor', icon: '🎓' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className="flex flex-col items-center gap-1 px-4 py-2 transition-colors"
            style={{
              color: activeTab === tab.id ? '#C9A84C' : 'rgba(250, 248, 244, 0.4)',
            }}
            aria-label={tab.label}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="text-xs font-semibold uppercase tracking-widest">{tab.label}</span>
            {activeTab === tab.id && (
              <div
                className="w-1 h-1 rounded-full"
                style={{ backgroundColor: '#C9A84C' }}
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default MainApp
