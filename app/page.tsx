'use client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="text-6xl mb-2">🎃</div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Chasse aux Terreurs
          </CardTitle>
          <CardDescription className="text-base">
            Scanne les QR codes cachés pour découvrir les monstres et résoudre les énigmes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Link href="/scan" className="block">
            <Button size="lg" className="w-full text-lg h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Scanner un QR Code
            </Button>
          </Link>
          <div className="text-center text-sm text-muted-foreground">
            Prêt à affronter les créatures de la nuit ?
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
