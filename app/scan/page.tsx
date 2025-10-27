'use client'
import { useEffect, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Scan() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const scanner = new Html5Qrcode("qr-reader")

    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      (decodedText) => {
        scanner.stop()
        try {
          // Extraire l'ID du QR
          const url = new URL(decodedText)
          const id = url.searchParams.get('id')
          router.push(`/ar?id=${id}`)
        } catch (err) {
          setError('QR code invalide')
        }
      },
      () => {
        // Error callback
      }
    ).catch((err) => {
      setError('Impossible d\'accéder à la caméra. Vérifiez les permissions.')
      console.error(err)
    })

    return () => {
      scanner.stop().catch(() => {})
    }
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 flex flex-col items-center justify-start pt-8">
      <Card className="w-full max-w-md shadow-xl mb-6">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-blue-600">Scanner QR Code</CardTitle>
          <CardDescription>
            Pointe ta caméra vers un QR code pour découvrir un monstre
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div id="qr-reader" className="w-full rounded-lg overflow-hidden border-2 border-blue-200"></div>
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      <Button
        variant="outline"
        onClick={() => router.push('/')}
        className="border-blue-200 hover:bg-blue-50"
      >
        Retour à l&apos;accueil
      </Button>
    </div>
  )
}
