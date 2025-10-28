'use client'
import { ReactNode } from 'react'
import { StatsBar } from './StatsBar'

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <StatsBar />
      {children}
    </>
  )
}
