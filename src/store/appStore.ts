import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ErrorPattern {
  id: string
  name: string
  description: string
  errorRate: number
  subject: string
  marksImpact: number
  completedProblems: number
}

export interface SessionData {
  timestamp: string
  patternsTargeted: string[]
  problemsCompleted: number
  score: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'mentor'
  content: string
  timestamp: string
}

export interface AppStoreState {
  name: string
  examTarget: string
  examCategory: string
  examDate: string
  dailyHours: number
  streak: number
  lastSessionDate: string | null
  momentum: number
  daysActive: number
  tasksDone: number
  tasksTotal: number
  weekData: number[]
  diagnosticComplete: boolean
  diagnosticScore: number
  errorPatterns: ErrorPattern[]
  sessionHistory: SessionData[]
  chatHistory: ChatMessage[]
  dailyInsights: string[]
  setOnboarding: (data: Partial<Pick<AppStoreState, 'name' | 'examTarget' | 'examCategory' | 'examDate' | 'dailyHours'>>) => void
  setDiagnosticComplete: (patterns: ErrorPattern[], score: number) => void
  incrementStreak: () => void
  addSession: (session: SessionData) => void
  updateMomentum: (value: number) => void
  addChatMessage: (message: ChatMessage) => void
  addInsight: (insight: string) => void
  completeTask: () => void
}

export const useAppStore = create<AppStoreState>()(persist(
  (set) => ({
    name: '',
    examTarget: '',
    examCategory: '',
    examDate: '',
    dailyHours: 2,
    streak: 0,
    lastSessionDate: null,
    momentum: 0,
    daysActive: 0,
    tasksDone: 0,
    tasksTotal: 15,
    weekData: [0, 0, 0, 0, 0, 0, 0],
    diagnosticComplete: false,
    diagnosticScore: 0,
    errorPatterns: [],
    sessionHistory: [],
    chatHistory: [],
    dailyInsights: [],
    
    setOnboarding: (data) => set((state) => ({ ...state, ...data })),
    
    setDiagnosticComplete: (patterns, score) => set((state) => ({
      ...state,
      diagnosticComplete: true,
      errorPatterns: patterns,
      diagnosticScore: score,
    })),
    
    incrementStreak: () => set((state) => {
      const today = new Date().toISOString().slice(0, 10)
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
      
      if (state.lastSessionDate === today) {
        return state
      }
      
      const newStreak = state.lastSessionDate === yesterday ? state.streak + 1 : 1
      
      return {
        ...state,
        streak: newStreak,
        lastSessionDate: today,
        daysActive: state.daysActive + 1,
      }
    }),
    
    addSession: (session) => set((state) => ({
      ...state,
      sessionHistory: [...state.sessionHistory, session].slice(-50),
    })),
    
    updateMomentum: (value) => set((state) => ({
      ...state,
      momentum: Math.max(0, Math.min(100, value)),
    })),
    
    addChatMessage: (message) => set((state) => ({
      ...state,
      chatHistory: [...state.chatHistory, message].slice(-20),
    })),
    
    addInsight: (insight) => set((state) => ({
      ...state,
      dailyInsights: [insight, ...state.dailyInsights].slice(0, 10),
    })),
    
    completeTask: () => set((state) => ({
      ...state,
      tasksDone: Math.min(state.tasksDone + 1, state.tasksTotal),
    })),
  }),
  {
    name: 'clarix_v1',
  }
))
