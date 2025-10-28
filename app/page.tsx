'use client'
import Link from 'next/link'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Ghost, Skull, Moon } from 'lucide-react'
import { useGame } from '@/contexts/GameContext'

export default function Home() {
  const game = useGame()

  // Reset game state when arriving on home page
  useEffect(() => {
    game.resetGame()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-orange-900 flex flex-col items-center justify-center p-4 pt-28 relative overflow-hidden">
      {/* Spooky background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Ghost className="absolute top-20 left-10 w-8 h-8 text-purple-300/20 animate-pulse" />
        <Skull className="absolute top-40 right-20 w-10 h-10 text-orange-300/20 animate-pulse" />
        <Moon className="absolute top-10 right-10 w-12 h-12 text-yellow-200/30" />
        <Ghost className="absolute bottom-20 right-10 w-8 h-8 text-purple-300/20 animate-pulse" />
        <Skull className="absolute bottom-40 left-20 w-10 h-10 text-orange-300/20 animate-pulse" />
      </div>

      <Card className="w-full max-w-md shadow-2xl border-4 border-orange-500 bg-gradient-to-br from-gray-900 to-black relative z-10">
        <CardHeader className="text-center space-y-4 border-b-2 border-orange-500/50 pb-6">
          <div className="text-7xl mb-2 animate-bounce drop-shadow-[0_0_15px_rgba(255,165,0,0.7)]">
            🎃
          </div>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
            Chasse aux Terreurs
          </CardTitle>
          <CardDescription className="text-base text-orange-100/90 font-medium">
            Scanne les QR codes cachés pour découvrir les monstres et résoudre les énigmes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-orange-900/50 border-2 border-orange-400 rounded-lg p-4 mb-4">
            <p className="text-orange-200 font-bold text-sm mb-2 text-center">🗺️ Premier indice :</p>
            <p className="text-orange-100 text-lg italic text-center">&quot;Rouge, blanc... Ou rosé&quot;</p>
          </div>
          <Link href="/scan" className="block">
            <Button
              size="lg"
              className="w-full text-lg h-16 bg-gradient-to-r from-orange-600 via-red-600 to-purple-600 hover:from-orange-700 hover:via-red-700 hover:to-purple-700 text-white font-bold shadow-lg shadow-orange-500/50 border-2 border-orange-400 transition-all hover:scale-105"
            >
              👻 Scanner un QR Code 👻
            </Button>
          </Link>
          <div className="text-center text-sm text-orange-300 font-semibold italic">
            Oses-tu affronter les créatures de la nuit ? 🌙
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
