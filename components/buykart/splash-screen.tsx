'use client'

import { useEffect, useState } from 'react'
import { DEFAULT_TAGLINE, useAppSettings } from '@/lib/queries'
import { cn } from '@/lib/utils'
import { BrandMark } from './brand'

type Phase = 'enter' | 'grow' | 'reveal' | 'exit' | 'done'

let playedThisSession = false

export function SplashScreen() {
  const [phase, setPhase] = useState<Phase>(playedThisSession ? 'done' : 'enter')
  const { data } = useAppSettings()
  const tagline = data?.app_tagline?.trim() || DEFAULT_TAGLINE

  useEffect(() => {
    if (phase === 'done') return
    playedThisSession = true
    const timers = [
      setTimeout(() => setPhase('grow'), 30),
      setTimeout(() => setPhase('reveal'), 800),
      setTimeout(() => setPhase('exit'), 1700),
      setTimeout(() => setPhase('done'), 2200),
    ]
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 'done') return null

  const revealed = phase === 'reveal' || phase === 'exit'

  return (
    <div
      role="status"
      aria-label="Loading Buykart"
      className={cn(
        'fixed inset-0 z-[100] flex items-center justify-center bg-ink transition-opacity duration-500 ease-out',
        phase === 'exit' ? 'pointer-events-none opacity-0' : 'opacity-100',
      )}
    >
      <div className="flex items-center">
        <div
          className={cn(
            'transition-all duration-500 ease-out',
            phase === 'enter' ? 'scale-50 opacity-0' : 'scale-100 opacity-100',
            revealed ? 'size-14' : 'size-[88px]',
          )}
        >
          <BrandMark size={revealed ? 56 : 88} className="size-full transition-all duration-500 ease-out" />
        </div>
        <div
          className={cn(
            'flex flex-col overflow-hidden transition-all duration-500 ease-out',
            revealed ? 'ml-3 max-w-72 translate-x-0 opacity-100' : 'ml-0 max-w-0 translate-x-6 opacity-0',
          )}
        >
          <span className="whitespace-nowrap text-3xl font-extrabold leading-none tracking-tight text-ink-foreground">
            Buykart
          </span>
          <span className="mt-1.5 whitespace-nowrap text-sm font-semibold text-primary">{tagline}</span>
        </div>
      </div>
    </div>
  )
}
