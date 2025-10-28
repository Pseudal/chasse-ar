'use client'
import { Clock, Trophy } from 'lucide-react'
import { useGame } from '@/contexts/GameContext'
import { usePathname } from 'next/navigation'

export function StatsBar() {
  const game = useGame()
  const pathname = usePathname()

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Hide on AR page (it has its own stats display)
  if (pathname === '/ar') {
    return null
  }

  return (
    <div className="fixed top-4 left-4 right-4 z-50 pointer-events-none">
      <div className="max-w-md mx-auto">
        <div className="bg-gradient-to-r from-purple-900/95 to-orange-900/95 backdrop-blur rounded-lg p-3 shadow-lg border-2 border-orange-500 pointer-events-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-orange-200">
              👻 Monstres: {game.monstersFound.length}/{game.totalMonsters}
            </span>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-sm text-orange-300 font-semibold">
                <Clock className="w-4 h-4" />
                {formatTime(game.elapsedTime)}
              </div>
              <div className="flex items-center gap-1 text-sm text-yellow-300 font-bold">
                <Trophy className="w-4 h-4" />
                {game.score}
              </div>
            </div>
          </div>
          <div className="w-full bg-black/50 rounded-full h-2 border border-orange-500/50">
            <div
              className="bg-gradient-to-r from-orange-500 via-red-500 to-purple-500 h-2 rounded-full transition-all duration-500 shadow-lg shadow-orange-500/50"
              style={{ width: `${game.progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
