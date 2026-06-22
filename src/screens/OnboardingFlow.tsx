import { useState } from 'react'
import { useAppStore } from '../store/appStore'
import OnboardingStep1 from '../components/onboarding/Step1'
import OnboardingStep2 from '../components/onboarding/Step2'
import OnboardingStep3 from '../components/onboarding/Step3'
import OnboardingStep4 from '../components/onboarding/Step4'
import OnboardingStep5 from '../components/onboarding/Step5'

interface OnboardingFlowProps {
  onComplete: () => void
}

const OnboardingFlow = ({ onComplete }: OnboardingFlowProps) => {
  const [step, setStep] = useState(1)
  const { setOnboarding } = useAppStore()

  const handleNext = (data?: any) => {
    if (data) {
      setOnboarding(data)
    }
    if (step < 5) {
      setStep(step + 1)
    } else {
      onComplete()
    }
  }

  return (
    <div className="w-full h-full">
      {/* Progress bar */}
      <div className="h-1 bg-charcoal" style={{ backgroundColor: '#3A3A3C' }}>
        <div
          style={{
            height: '100%',
            backgroundColor: '#C9A84C',
            width: `${(step / 5) * 100}%`,
            transition: 'width 280ms ease-out',
          }}
        />
      </div>

      {/* Step content */}
      <div className="w-full h-[calc(100%-4px)] overflow-hidden">
        {step === 1 && <OnboardingStep1 onNext={() => handleNext()} />}
        {step === 2 && <OnboardingStep2 onNext={(name) => handleNext({ name })} />}
        {step === 3 && <OnboardingStep3 onNext={(data) => handleNext(data)} />}
        {step === 4 && <OnboardingStep4 onNext={(data) => handleNext(data)} />}
        {step === 5 && <OnboardingStep5 onNext={() => handleNext()} />}
      </div>
    </div>
  )
}

export default OnboardingFlow
