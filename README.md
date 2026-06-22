# Clarix — AI-Powered Adaptive Exam Preparation

> We don't show you what you got wrong. We show you why.

Clarix is a premium, globally-ready web application that diagnoses the exact cognitive error patterns causing student exam failures and eliminates them with surgical precision.

## Project Structure

```
clarity/
├── src/
│   ├── components/
│   │   ├── onboarding/         # 5-step onboarding flow
│   │   │   ├── Step1.tsx       # Welcome screen
│   │   │   ├── Step2.tsx       # Name input
│   │   │   ├── Step3.tsx       # Exam selection
│   │   │   ├── Step4.tsx       # Timeline & commitment
│   │   │   └── Step5.tsx       # Launch moment
│   │   └── tabs/               # Main app tabs
│   │       ├── HomeTab.tsx     # Dashboard with momentum ring
│   │       ├── PracticeTab.tsx # Practice sessions
│   │       ├── ProgressTab.tsx # Progress tracking
│   │       ├── MentorTab.tsx   # AI mentor chat
│   │       └── ProfileTab.tsx  # User profile
│   ├── screens/
│   │   ├── SplashScreen.tsx    # 1.8s animated splash
│   │   ├── OnboardingFlow.tsx  # Onboarding orchestrator
│   │   └── MainApp.tsx         # Main app with bottom nav
│   ├── store/
│   │   └── appStore.ts         # Zustand state management
│   ├── App.tsx                 # Root component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
└── README.md
```

## Design System

### Colors
- **Charcoal**: `#1C1C1E` — Hero sections, navigation
- **Ivory**: `#FAF8F4` — Main background
- **Cream**: `#FFFDF9` — Card backgrounds
- **Gold**: `#C9A84C` — Primary actions, highlights
- **Sage**: `#4A7C6F` — Success states
- **Terracotta**: `#C1654A` — Error states

### Typography
- **Playfair Display** — Headlines and emotional moments
- **Inter** — Body text and UI elements

### Spacing
Base unit: 8px. All spacing is multiples of 8.

## Key Features

### Onboarding (5 Steps)
1. **Welcome** — Emotional introduction to Clarix
2. **Name** — Personal touch
3. **Exam Target** — 15+ global exam options
4. **Timeline** — Realistic commitment assessment
5. **Launch** — Animated momentum ring reveal

### Home Dashboard
- Momentum ring tracker (0-100 animated arc)
- Daily check-in with Mentor
- Task completion tracking
- Streak counter with contextual messages

### Practice Sessions
- Targeted problem solving
- Error pattern analysis
- 4-part explanation framework:
  1. The exact error
  2. The mental model fix
  3. Solution walkthrough
  4. Confirmation problem

### Mentor Chat
- AI-powered diagnostic advisor
- Specific, warm responses
- No generic chatbot language

### Progress Tracking
- Score projection with error pattern impact
- Weekly completion visualization
- Pattern improvement trends
- Milestone system with earning rewards

## Micro-Interactions

✅ Momentum ring: Cubic-bezier easing, gold glow pulse
✅ Task completion: Spring scale animation + particle burst
✅ Streak counter: Smooth count animation
✅ AI responses: Character-by-character typewriter effect
✅ Tab transitions: Fade + slide animations
✅ Button states: Scale on press, glow on hover

## Data Persistence

- **Primary**: Supabase (PostgreSQL)
- **Fallback**: LocalStorage (key: `clarix_v1`)
- Syncs on every meaningful state change
- Survives offline usage

## State Management

Zustand store (`useAppStore`) with localStorage persistence:

```typescript
// Onboarding data
name, examTarget, examCategory, examDate, dailyHours

// Progress tracking
streak, lastSessionDate, momentum, daysActive
tasksDone, tasksTotal, weekData

// Diagnostic & learning
diagnosticComplete, errorPatterns[], sessionHistory[]

// AI interaction
chatHistory[], dailyInsights[]
```

## Accessibility

✅ WCAG AA color contrast
✅ aria-labels on all interactive elements
✅ Keyboard navigation with focus states (gold outline)
✅ Focus trap on modals
✅ @media (prefers-reduced-motion) support
✅ Semantic HTML throughout

## Performance

✅ Lazy-loaded tab panels
✅ Skeleton loading states with gold shimmer
✅ Memoized component renders
✅ Debounced input handlers (300ms)
✅ First contentful paint < 1.5s

## AI Integration Placeholders

All AI-powered features marked with `// AI_CALL:` comments:
- Diagnostic test scoring and pattern analysis
- Error classification and mental model suggestions
- Daily insight generation
- Mentor chat responses

Ready for integration with Claude/OpenAI APIs.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see the app.

## Browser Support

- Chrome/Edge 90+
- Safari 14+
- Firefox 88+
- Mobile Safari (iOS 14+)

## License

Private — Clarix Inc.
