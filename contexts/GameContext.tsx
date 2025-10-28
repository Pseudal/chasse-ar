'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface GameState {
  // Progress tracking
  monstersFound: string[]
  totalMonsters: number
  startTime: number | null
  endTime: number | null

  // Score
  score: number
  hintsUsed: number

  // Actions
  markMonsterFound: (monsterId: string) => void
  startGame: () => void
  endGame: () => void
  resetGame: () => void
  useHint: () => void

  // Computed
  progress: number
  elapsedTime: number
  isGameComplete: boolean
}

const GameContext = createContext<GameState | undefined>(undefined)

const TOTAL_MONSTERS = 4 // QR1, QR2, QR3, QR4

export function GameProvider({ children }: { children: ReactNode }) {
  const [monstersFound, setMonstersFound] = useState<string[]>([])
  const [startTime, setStartTime] = useState<number | null>(null)
  const [endTime, setEndTime] = useState<number | null>(null)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [currentTime, setCurrentTime] = useState(Date.now())

  // Update current time every second for elapsed time calculation
  useEffect(() => {
    if (startTime && !endTime) {
      const interval = setInterval(() => {
        setCurrentTime(Date.now())
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [startTime, endTime])

  // Load saved state from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chasse-ar-game-state')
      if (saved) {
        try {
          const state = JSON.parse(saved)
          setMonstersFound(state.monstersFound || [])
          setStartTime(state.startTime || null)
          setEndTime(state.endTime || null)
          setHintsUsed(state.hintsUsed || 0)
        } catch (e) {
          console.error('Error loading game state:', e)
        }
      }
    }
  }, [])

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('chasse-ar-game-state', JSON.stringify({
        monstersFound,
        startTime,
        endTime,
        hintsUsed
      }))
    }
  }, [monstersFound, startTime, endTime, hintsUsed])

  const markMonsterFound = (monsterId: string) => {
    if (!monstersFound.includes(monsterId)) {
      setMonstersFound(prev => [...prev, monsterId])

      // Check if game is complete
      if (monstersFound.length + 1 === TOTAL_MONSTERS) {
        endGame()
      }
    }
  }

  const startGame = () => {
    if (!startTime) {
      setStartTime(Date.now())
    }
  }

  const endGame = () => {
    if (!endTime) {
      setEndTime(Date.now())
    }
  }

  const resetGame = () => {
    setMonstersFound([])
    setStartTime(null)
    setEndTime(null)
    setHintsUsed(0)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('chasse-ar-game-state')
    }
  }

  const useHint = () => {
    setHintsUsed(prev => prev + 1)
  }

  const progress = (monstersFound.length / TOTAL_MONSTERS) * 100
  const elapsedTime = startTime
    ? Math.floor(((endTime || currentTime) - startTime) / 1000)
    : 0

  // Calculate score: base 1000 points, -100 per hint, -1 point per second
  const score = Math.max(0, 1000 - (hintsUsed * 100) - elapsedTime)

  const isGameComplete = monstersFound.length === TOTAL_MONSTERS

  return (
    <GameContext.Provider value={{
      monstersFound,
      totalMonsters: TOTAL_MONSTERS,
      startTime,
      endTime,
      score,
      hintsUsed,
      markMonsterFound,
      startGame,
      endGame,
      resetGame,
      useHint,
      progress,
      elapsedTime,
      isGameComplete
    }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider')
  }
  return context
}
