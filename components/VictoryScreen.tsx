'use client'
import { useRef, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Camera, Share2, RotateCcw, Download } from 'lucide-react'
import { useGame } from '@/contexts/GameContext'
import { useRouter } from 'next/navigation'

export function VictoryScreen() {
  const game = useGame()
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [photoTaken, setPhotoTaken] = useState(false)
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)

  // Start camera for photo
  useEffect(() => {
    if (typeof window !== 'undefined' && navigator?.mediaDevices?.getUserMedia && !photoTaken) {
      navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' } // Use front camera for selfie
      })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      })
      .catch(err => {
        console.error('Error accessing camera:', err)
      })
    }

    return () => {
      // Clean up camera stream
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [photoTaken])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext('2d')

      if (context) {
        // Set canvas size to match video
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight

        // Draw video frame
        context.drawImage(video, 0, 0, canvas.width, canvas.height)

        // Add victory frame overlay with gradient
        const gradient = context.createLinearGradient(0, canvas.height - 150, 0, canvas.height)
        gradient.addColorStop(0, 'rgba(123, 31, 162, 0.9)') // purple
        gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.9)') // black
        gradient.addColorStop(1, 'rgba(251, 146, 60, 0.9)') // orange
        context.fillStyle = gradient
        context.fillRect(0, canvas.height - 150, canvas.width, 150)

        // Add victory text with gradient
        context.fillStyle = '#FFD700'
        context.font = 'bold 52px Arial'
        context.textAlign = 'center'
        context.strokeStyle = '#FF6600'
        context.lineWidth = 3
        context.strokeText('🎃 VICTOIRE! 🎃', canvas.width / 2, canvas.height - 90)
        context.fillText('🎃 VICTOIRE! 🎃', canvas.width / 2, canvas.height - 90)

        context.fillStyle = '#FFA500'
        context.font = 'bold 26px Arial'
        context.strokeStyle = '#8B0000'
        context.lineWidth = 2
        const statsText = `Score: ${game.score} | Temps: ${formatTime(game.elapsedTime)}`
        context.strokeText(statsText, canvas.width / 2, canvas.height - 50)
        context.fillText(statsText, canvas.width / 2, canvas.height - 50)

        // Get photo URL
        const url = canvas.toDataURL('image/png')
        setPhotoUrl(url)
        setPhotoTaken(true)
      }
    }
  }

  const downloadPhoto = () => {
    if (photoUrl) {
      const link = document.createElement('a')
      link.href = photoUrl
      link.download = `chasse-terreurs-${Date.now()}.png`
      link.click()
    }
  }

  const sharePhoto = async () => {
    if (!photoUrl) return

    try {
      // Convert data URL to blob
      const response = await fetch(photoUrl)
      const blob = await response.blob()
      const file = new File([blob], 'chasse-terreurs.png', { type: 'image/png' })

      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Chasse aux Terreurs',
          text: `J'ai terminé la Chasse aux Terreurs avec un score de ${game.score}! 🎃`,
          files: [file]
        })
      } else {
        // Fallback: copy to clipboard or download
        downloadPhoto()
      }
    } catch (error) {
      console.error('Error sharing:', error)
      downloadPhoto()
    }
  }

  const restartGame = () => {
    game.resetGame()
    router.push('/')
  }

  return (
    <div className="min-h-screen fixed inset-0 bg-gradient-to-br from-purple-900 via-black to-orange-900 flex items-center justify-center p-4 z-50 relative overflow-hidden">
      {/* Spooky animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl animate-bounce opacity-20">👻</div>
        <div className="absolute top-20 right-20 text-5xl animate-pulse opacity-20">🎃</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-pulse opacity-20">💀</div>
        <div className="absolute bottom-10 right-10 text-6xl animate-bounce opacity-20">🦇</div>
      </div>

      <Card className="w-full max-w-md shadow-2xl border-4 border-orange-500 bg-gradient-to-br from-gray-900 to-black relative z-10">
        <CardContent className="p-6 space-y-6">
          {/* Victory Header */}
          <div className="text-center space-y-2">
            <div className="text-7xl mb-4 animate-bounce drop-shadow-[0_0_20px_rgba(255,165,0,0.8)]">🏆</div>
            <h1 className="text-5xl font-bold text-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text drop-shadow-lg">
              Félicitations !
            </h1>
            <p className="text-orange-200 text-xl font-bold">
              Tu as vaincu tous les monstres ! 👻
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-yellow-600 to-orange-600 p-4 rounded-lg text-center border-2 border-yellow-400 shadow-lg shadow-yellow-500/50">
              <div className="text-4xl font-bold text-white drop-shadow-lg">{game.score}</div>
              <div className="text-sm text-yellow-100 font-semibold">Score</div>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-4 rounded-lg text-center border-2 border-purple-400 shadow-lg shadow-purple-500/50">
              <div className="text-4xl font-bold text-white drop-shadow-lg">{formatTime(game.elapsedTime)}</div>
              <div className="text-sm text-purple-100 font-semibold">Temps</div>
            </div>
          </div>

          {/* Photo Section */}
          {!photoTaken ? (
            <div className="space-y-3">
              <p className="text-center text-sm text-orange-300 font-bold">
                📸 Prends une photo souvenir de ta victoire ! 📸
              </p>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full rounded-lg border-4 border-orange-500 shadow-lg shadow-orange-500/50"
              />
              <Button
                onClick={takePhoto}
                className="w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 h-14 text-lg font-bold border-2 border-yellow-400 shadow-lg shadow-yellow-500/50"
              >
                <Camera className="w-5 h-5 mr-2" />
                Capturer le moment 📸
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <img
                src={photoUrl || ''}
                alt="Victory"
                className="w-full rounded-lg border-4 border-orange-500 shadow-lg shadow-orange-500/50"
              />
              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={downloadPhoto}
                  variant="outline"
                  className="w-full border-2 border-purple-500 bg-black/50 text-purple-300 hover:bg-purple-900/50"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger
                </Button>
                <Button
                  onClick={sharePhoto}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-2 border-purple-400 shadow-lg shadow-purple-500/50"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager
                </Button>
              </div>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />

          {/* Actions */}
          <div className="space-y-2">
            <Button
              onClick={restartGame}
              variant="outline"
              className="w-full border-2 border-orange-500 bg-black/50 text-orange-300 hover:bg-orange-900/50 h-12 font-bold"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              🔄 Recommencer la Chasse
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
