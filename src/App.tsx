import { useEffect, useState } from 'react'
import { useAppStore } from './store/appStore'
import SplashScreen from './screens/SplashScreen'
import OnboardingFlow from './screens/OnboardingFlow'
import MainApp from './screens/MainApp'

type AppState = 'splash' | 'onboarding' | 'main'

export function App() {
  const [appState, setAppState] = useState<AppState>('splash')
  const { name, examTarget, diagnosticComplete } = useAppStore()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (name && diagnosticComplete) {
        setAppState('main')
      } else if (name) {
        setAppState('main')
      } else {
        setAppState('onboarding')
      }
    }, 1800)

    return () => clearTimeout(timer)
  }, [name, diagnosticComplete])

  return (
    <div className="w-full h-full">
      {appState === 'splash' && <SplashScreen />}
      {appState === 'onboarding' && <OnboardingFlow onComplete={() => setAppState('main')} />}
      {appState === 'main' && <MainApp />}
    </div>
  )
}
