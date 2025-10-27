'use client'
import { Canvas } from '@react-three/fiber'
import { Suspense as ReactSuspense, useEffect, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { getMonsterById } from '@/data/monsters'
import type { Monster } from '@/data/types'

function ARContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [showQuestion, setShowQuestion] = useState(false)
  const [userAnswer, setUserAnswer] = useState('')
  const [isCorrect, setIsCorrect] = useState(false)
  const [error, setError] = useState(false)

  const id = searchParams.get('id') || 'QR1'
  const monster = getMonsterById(id) || getMonsterById('QR1')!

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

  const checkAnswer = () => {
    if (userAnswer.toLowerCase().trim() === monster.answer?.toLowerCase()) {
      setIsCorrect(true)
      setError(false)
    } else {
      setError(true)
    }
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
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <ReactSuspense fallback={null}>
            <Monster color={monster.color} />
          </ReactSuspense>
        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
        {/* Header */}
        <Card className="pointer-events-auto bg-white/95 backdrop-blur border-2 border-blue-200 shadow-xl">
          <CardContent className="p-4">
            <h2 className="text-blue-600 text-2xl font-bold">{monster.name}</h2>
            <p className="text-gray-700 mt-2 font-medium">{monster.text}</p>
          </CardContent>
        </Card>

        {/* Question ou Success */}
        <Card className="pointer-events-auto bg-white/95 backdrop-blur border-2 border-blue-200 shadow-xl">
          <CardContent className="p-4 space-y-3">
            {!showQuestion && !isCorrect && (
              <Button
                onClick={() => setShowQuestion(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 h-12 text-lg"
              >
                Répondre à l&apos;énigme
              </Button>
            )}

            {showQuestion && !isCorrect && monster.question && (
              <div className="space-y-3">
                <p className="text-gray-900 font-semibold text-lg">{monster.question}</p>
                <Input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  className="border-blue-200 focus:border-blue-400"
                  placeholder="Ta réponse..."
                />
                {error && (
                  <p className="text-red-600 text-sm font-medium">Réponse incorrecte, réessaie !</p>
                )}
                <Button
                  onClick={checkAnswer}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 h-12"
                >
                  Valider
                </Button>
              </div>
            )}

            {isCorrect && (
              <div className="text-center space-y-3">
                <p className="text-green-600 text-2xl font-bold">✅ Correct !</p>
                <Button
                  onClick={() => router.push('/scan')}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 h-12"
                >
                  Scanner le suivant
                </Button>
              </div>
            )}

            {/* Boss final = fin du jeu */}
            {id === 'QR3' && (
              <Button
                onClick={() => router.push('/')}
                variant="outline"
                className="w-full border-blue-300 hover:bg-blue-50 h-12 mt-2"
              >
                Recommencer
              </Button>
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
 * Affiche un cube coloré par défaut
 * Pour utiliser un modèle 3D GLB, décommentez la partie avec useGLTF
 */
function Monster({ color = 'orange' }: { color?: string }) {
  // Pour charger un modèle 3D GLB :
  // import { useGLTF } from '@react-three/drei'
  // const { scene } = useGLTF('/models/votre-modele.glb')
  // return <primitive object={scene} scale={1.5} position={[0, -1, 0]} />

  return (
    <mesh rotation={[0, Math.PI / 4, 0]} position={[0, 0, 0]}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}
