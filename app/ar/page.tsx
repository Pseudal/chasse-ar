'use client'
import { Canvas } from '@react-three/fiber'
import { Suspense as ReactSuspense, useEffect, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Volume2, VolumeX, Clock, Trophy } from 'lucide-react'
import { getMonsterById } from '@/data/monsters'
import { useGame } from '@/contexts/GameContext'
import { VictoryScreen } from '@/components/VictoryScreen'
import type { Monster } from '@/data/types'

function ARContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [monsterDiscovered, setMonsterDiscovered] = useState(false)
  const [audioPlaying, setAudioPlaying] = useState(false)

  const game = useGame()

  const id = searchParams.get('id') || 'QR1'
  const monster = getMonsterById(id) || getMonsterById('QR1')!

  const alreadyFound = game.monstersFound.includes(id)

  // Démarrer caméra
  useEffect(() => {
    // Vérifier que nous sommes côté client et que l'API est disponible
    if (typeof window !== 'undefined' && navigator?.mediaDevices?.getUserMedia) {
      navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      })
      .catch(err => {
        console.error('Erreur caméra:', err)
      })
    }
  }, [])

  // Start game timer on first monster
  useEffect(() => {
    if (!game.startTime) {
      game.startGame()
    }
  }, [game])

  // Play audio automatically when monster appears
  useEffect(() => {
    if (monster.audio && audioRef.current && !alreadyFound) {
      // Small delay for better UX
      setTimeout(() => {
        audioRef.current?.play().catch(() => {
          // Auto-play might be blocked, user will need to click audio button
        })
      }, 1000)
    }
  }, [monster.audio, alreadyFound])

  const toggleAudio = () => {
    if (audioRef.current) {
      if (audioPlaying) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      } else {
        audioRef.current.play()
      }
      setAudioPlaying(!audioPlaying)
    }
  }

  const discoverMonster = () => {
    setMonsterDiscovered(true)

    // Mark monster as found
    game.markMonsterFound(id)

    // Check if game is complete
    if (id === 'QR4' || game.monstersFound.length + 1 === game.totalMonsters) {
      game.endGame()
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Show victory screen if game is complete
  if (game.isGameComplete && id === 'QR4') {
    return <VictoryScreen />
  }

  return (
    <div className="relative w-full h-screen bg-black">
      {/* Feed caméra */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay 3D */}
      <div className="absolute inset-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }} key={id}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.0} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff6600" />
          <ReactSuspense fallback={null} key={monster.id}>
            <Monster monster={monster} key={monster.id} />
          </ReactSuspense>
        </Canvas>
      </div>

      {/* Audio Element */}
      {monster.audio && (
        <audio
          ref={audioRef}
          src={monster.audio}
          onPlay={() => setAudioPlaying(true)}
          onPause={() => setAudioPlaying(false)}
          onEnded={() => setAudioPlaying(false)}
        />
      )}

      {/* UI Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
        {/* Top Stats Bar */}
        <div className="pointer-events-auto space-y-2">
          {/* Progress Bar */}
          <div className="bg-gradient-to-r from-purple-900/95 to-orange-900/95 backdrop-blur rounded-lg p-3 shadow-lg border-2 border-orange-500">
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

          {/* Monster Header */}
          <Card className="bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur border-4 border-orange-500 shadow-xl shadow-orange-500/50">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-orange-400 text-2xl font-bold drop-shadow-lg">{monster.name}</h2>
                  <p className="text-orange-100 mt-2 font-medium">{monster.text}</p>
                  {alreadyFound && (
                    <p className="text-green-400 text-sm mt-2 font-semibold">✓ Déjà trouvé</p>
                  )}
                </div>
                {monster.audio && (
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={toggleAudio}
                    className="ml-2 shrink-0 border-2 border-orange-500 bg-black/50 text-orange-400 hover:bg-orange-900/50"
                  >
                    {audioPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Hint Card */}
        <Card className="pointer-events-auto bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur border-4 border-orange-500 shadow-xl shadow-orange-500/50">
          <CardContent className="p-4 space-y-3">
            {!monsterDiscovered && !alreadyFound && (
              <Button
                onClick={discoverMonster}
                className="w-full bg-gradient-to-r from-orange-600 via-red-600 to-purple-600 hover:from-orange-700 hover:via-red-700 hover:to-purple-700 h-12 text-lg font-bold border-2 border-orange-400 shadow-lg shadow-orange-500/50"
              >
                👁️ Découvrir le monstre
              </Button>
            )}

            {(monsterDiscovered || alreadyFound) && monster.hint && id !== 'QR4' && (
              <div className="space-y-3">
                <div className="text-center space-y-2">
                  <p className="text-green-400 text-xl font-bold drop-shadow-lg">✅ Monstre découvert !</p>
                  <div className="bg-gradient-to-r from-purple-900/50 to-orange-900/50 border-2 border-orange-400 rounded-lg p-4">
                    <p className="text-orange-200 font-bold text-sm mb-2">🗺️ Indice pour le prochain :</p>
                    <p className="text-orange-100 text-lg italic">&quot;{monster.hint}&quot;</p>
                  </div>
                </div>
                <Button
                  onClick={() => router.push('/scan')}
                  className="w-full bg-gradient-to-r from-orange-600 to-purple-600 hover:from-orange-700 hover:to-purple-700 h-12 font-bold border-2 border-orange-400 shadow-lg shadow-orange-500/50"
                >
                  🔍 Scanner le suivant
                </Button>
              </div>
            )}

            {/* Boss final = fin du jeu */}
            {id === 'QR4' && (monsterDiscovered || alreadyFound) && (
              <div className="space-y-3">
                <p className="text-green-400 text-2xl font-bold drop-shadow-lg text-center">🎉 Victoire !</p>
                <Button
                  onClick={() => router.push('/')}
                  variant="outline"
                  className="w-full border-2 border-purple-500 bg-black/50 text-purple-300 hover:bg-purple-900/30 h-12 font-bold"
                >
                  🔄 Recommencer
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function ARPage() {
  return (
    <ReactSuspense fallback={<div>Chargement...</div>}>
      <ARContent />
    </ReactSuspense>
  )
}

/**
 * Composant 3D représentant un monstre
 * Charge un modèle GLTF/GLB ou une image si fourni, sinon affiche un cube coloré
 */
function Monster({ monster }: { monster: Monster }) {
  const { useGLTF } = require('@react-three/drei')
  const { useLoader } = require('@react-three/fiber')
  const THREE = require('three')
  const [rotation, setRotation] = useState(0)

  // Animation de rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => prev + 0.01)
    }, 16)
    return () => clearInterval(interval)
  }, [])

  // Si une image est fournie, l'afficher sur un plan
  if (monster.image) {
    try {
      const texture = useLoader(THREE.TextureLoader, monster.image)
      const scale = monster.scale || 2.0
      const posY = monster.positionY !== undefined ? monster.positionY : 0

      return (
        <group key={monster.id}>
          <mesh position={[0, posY, 0]} rotation={[0, rotation, 0]}>
            <planeGeometry args={[scale, scale]} />
            <meshBasicMaterial map={texture} transparent={true} side={2} />
          </mesh>
        </group>
      )
    } catch (error) {
      console.error('Error loading image:', error)
      // Continue to fallback
    }
  }

  // Si un modèle 3D est fourni, le charger
  if (monster.model) {
    try {
      // Force reload by using the monster ID as a key
      const { scene } = useGLTF(monster.model)
      const scale = monster.scale || 1.5
      const posY = monster.positionY !== undefined ? monster.positionY : -1

      // Fix pumpkin rotation (it's tilted in the original file)
      const isPumpkin = monster.model.includes('pumpkin')
      const rotationX = isPumpkin ? Math.PI / 2 : 0 // Rotate 90 degrees on X axis for pumpkin
      const rotationY = isPumpkin ? 0 : rotation // Other models rotate on Y
      const rotationZ = isPumpkin ? rotation : 0 // Pumpkin rotates on Z (spin on its axis)

      return (
        <group key={monster.id}>
          <primitive
            object={scene.clone()}
            scale={scale}
            position={[0, posY, 0]}
            rotation={[rotationX, rotationY, rotationZ]}
          />
        </group>
      )
    } catch (error) {
      console.error('Error loading 3D model:', error)
      // Fallback to cube
    }
  }

  // Cube par défaut avec animation
  return (
    <mesh rotation={[0, rotation, 0]} position={[0, 0, 0]} key={monster.id}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={monster.color || 'orange'} />
    </mesh>
  )
}
