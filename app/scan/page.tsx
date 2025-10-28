'use client'
import { useEffect, useState, useRef } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Scan() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [scannedData, setScannedData] = useState<string | null>(null)
  const [permissionDenied, setPermissionDenied] = useState(false)
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const scannerStartedRef = useRef(false)

  useEffect(() => {
    let isMounted = true

    const startScanning = async () => {
      try {
        // Nettoyer le conteneur avant de commencer
        const readerElement = document.getElementById("qr-reader")
        if (readerElement) {
          readerElement.innerHTML = ''
        }

        const scanner = new Html5Qrcode("qr-reader")
        scannerRef.current = scanner

        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: 250 },
          (decodedText) => {
            // Arrêter le scanner
            scanner.stop().catch(() => {})
            scannerStartedRef.current = false

            // Debug: afficher ce qui a été scanné
            setScannedData(decodedText)
            console.log('QR scanné:', decodedText)

            let id: string | null = null

            // Essayer d'abord de parser comme URL
            try {
              const url = new URL(decodedText)
              id = url.searchParams.get('id')
            } catch {
              // Si ce n'est pas une URL, traiter comme texte brut
              if (decodedText && decodedText.trim()) {
                id = decodedText.trim()
              }
            }

            // Vérifier qu'on a bien un ID
            if (id) {
              console.log('ID extrait:', id)
              router.push(`/ar?id=${id}`)
            } else {
              setError(`QR code invalide. Contenu: "${decodedText}"`)
            }
          },
          () => {
            // Error callback (scanning errors, ignore silently)
          }
        )

        if (isMounted) {
          scannerStartedRef.current = true
        }
      } catch (err) {
        console.error('Erreur caméra:', err)
        const errorMessage = err instanceof Error ? err.message : String(err)

        // Détecter si c'est un problème de permissions
        if (errorMessage.includes('Permission') || errorMessage.includes('NotAllowedError')) {
          setPermissionDenied(true)
          setError('Accès à la caméra refusé. Veuillez autoriser l\'accès dans les paramètres du navigateur.')
        } else {
          setError('Impossible d\'accéder à la caméra. Vérifiez les permissions.')
        }
      }
    }

    startScanning()

    return () => {
      isMounted = false
      if (scannerRef.current && scannerStartedRef.current) {
        try {
          scannerRef.current.stop()
        } catch {
          // Ignorer les erreurs de nettoyage
        }
        scannerRef.current = null
        scannerStartedRef.current = false
      }
    }
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-orange-900 p-4 flex flex-col items-center justify-start pt-32">
      <Card className="w-full max-w-md shadow-2xl mb-6 border-4 border-orange-500 bg-gradient-to-br from-gray-900 to-black">
        <CardHeader className="text-center border-b-2 border-orange-500/50">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-purple-500 bg-clip-text text-transparent">
            👁️ Scanner QR Code 👁️
          </CardTitle>
          <CardDescription className="text-orange-100/80 font-medium">
            Pointe ta caméra vers un QR code pour invoquer un monstre...
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div id="qr-reader" className="w-full rounded-lg overflow-hidden border-4 border-orange-500 shadow-lg shadow-orange-500/50"></div>
          {scannedData && (
            <div className="mt-4 p-3 bg-gradient-to-r from-orange-900/50 to-purple-900/50 border-2 border-orange-400 rounded-lg text-orange-200 text-sm">
              <strong>✓ Scanné:</strong> {scannedData}
            </div>
          )}
          {error && (
            <div className="mt-4 p-3 bg-gradient-to-r from-red-900/50 to-orange-900/50 border-2 border-red-400 rounded-lg text-red-200 text-sm">
              <strong>⚠️ Erreur:</strong> {error}
              {permissionDenied && (
                <div className="mt-3 text-xs space-y-1 text-orange-200">
                  <p className="font-semibold">Comment autoriser la caméra:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Cliquez sur l&apos;icône 🔒 ou ⓘ dans la barre d&apos;adresse</li>
                    <li>Cherchez &quot;Caméra&quot; ou &quot;Camera&quot;</li>
                    <li>Sélectionnez &quot;Autoriser&quot;</li>
                    <li>Rechargez la page</li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-3">
        {permissionDenied && (
          <Button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 border-2 border-orange-400 shadow-lg shadow-orange-500/50"
          >
            🔄 Réessayer
          </Button>
        )}
        <Button
          variant="outline"
          onClick={() => router.push('/')}
          className="border-2 border-orange-500 bg-black/50 text-orange-300 hover:bg-orange-900/30 hover:text-orange-200"
        >
          🏠 Retour à l&apos;accueil
        </Button>
      </div>
    </div>
  )
}
