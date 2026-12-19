'use client'

import { useState, useSyncExternalStore } from 'react'
import { RotateCw, WifiOff } from 'lucide-react'

function subscribe(callback: () => void) {
  window.addEventListener('online', callback)
  window.addEventListener('offline', callback)
  return () => {
    window.removeEventListener('online', callback)
    window.removeEventListener('offline', callback)
  }
}

export function OfflineGate({ children }: { children: React.ReactNode }) {
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  )
  const [checking, setChecking] = useState(false)

  if (online) return <>{children}</>

  const retry = () => {
    setChecking(true)
    setTimeout(() => {
      setChecking(false)
      if (navigator.onLine) window.location.reload()
    }, 900)
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background px-8 text-center">
      <div className="flex size-24 items-center justify-center rounded-full bg-ink text-ink-foreground">
        <WifiOff className="size-10" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-balance">No Internet Connection</h1>
        <p className="max-w-xs leading-relaxed text-muted-foreground text-pretty">
          Buykart needs the internet to fetch live prices and deals. Check your Wi-Fi or mobile data and try again.
        </p>
      </div>
      <button
        type="button"
        onClick={retry}
        disabled={checking}
        className="flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition active:scale-95 disabled:opacity-70"
      >
        <RotateCw className={checking ? 'size-5 animate-spin' : 'size-5'} aria-hidden="true" />
        {checking ? 'Checking…' : 'Retry'}
      </button>
    </main>
  )
}
