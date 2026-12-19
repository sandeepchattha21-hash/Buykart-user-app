'use client'

import { useRef, useState } from 'react'
import { Bell, ClipboardPaste, Flame, Gift, Heart, Home, Search, User } from 'lucide-react'
import { parseProductLink } from '@/lib/products'
import { cn } from '@/lib/utils'
import { Logo } from './shared'

export type TabName = 'home' | 'deals' | 'search' | 'alerts' | 'profile'

export function TopHeader({ onNavigate }: { onNavigate: (tab: TabName, query?: string) => void }) {
  const [query, setQuery] = useState('')
  const [hint, setHint] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const submit = (value: string) => {
    const text = value.trim()
    if (!/^https?:\/\//i.test(text)) return onNavigate('search', text)
    const parsed = parseProductLink(text)
    if ('error' in parsed) return setHint(parsed.error)
    setHint(null)
    setQuery(parsed.query)
    onNavigate('search', parsed.query)
  }

  const pasteLink = async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (!text.trim()) throw new Error('empty')
      setQuery(text.trim())
      submit(text)
    } catch {
      setHint('Long-press the search bar and paste your Amazon or Flipkart link.')
      inputRef.current?.focus()
    }
  }

  return (
    <header className="sticky top-0 z-30 flex flex-col gap-3 border-b border-border bg-card/90 px-4 pb-3 pt-4 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-2">
        <Logo />
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="animate-glow flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground"
          >
            <Gift className="size-3.5" aria-hidden="true" />
            Refer & Earn
          </button>
          <button
            type="button"
            onClick={() => onNavigate('alerts')}
            aria-label="Wishlist"
            className="flex size-9 items-center justify-center rounded-full text-foreground transition hover:bg-muted"
          >
            <Heart className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('alerts')}
            aria-label="Price alerts"
            className="flex size-9 items-center justify-center rounded-full text-foreground transition hover:bg-muted"
          >
            <Bell className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          submit(query)
        }}
        className="flex flex-col gap-1.5"
      >
        <label htmlFor="header-search" className="sr-only">
          Search products or paste a product link
        </label>
        <div className="flex items-center gap-2 rounded-full border border-border bg-background py-1.5 pl-4 pr-1.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            id="header-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setHint(null)
            }}
            placeholder="Search or paste a product link…"
            className="min-w-0 flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={pasteLink}
            className="flex shrink-0 items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11px] font-bold text-ink-foreground transition active:scale-95"
          >
            <ClipboardPaste className="size-3.5 text-primary" aria-hidden="true" />
            Paste Link
          </button>
        </div>
        <p aria-live="polite" className={cn('px-4 text-[11px] font-medium text-destructive', !hint && 'sr-only')}>
          {hint}
        </p>
      </form>
    </header>
  )
}

const TABS: { name: TabName; label: string; icon: typeof Home }[] = [
  { name: 'home', label: 'Home', icon: Home },
  { name: 'deals', label: 'Deals', icon: Flame },
  { name: 'search', label: 'Search', icon: Search },
  { name: 'alerts', label: 'Alerts', icon: Bell },
  { name: 'profile', label: 'Profile', icon: User },
]

export function BottomDock({ active, onChange }: { active: TabName; onChange: (tab: TabName) => void }) {
  return (
    <nav aria-label="Main" className="pb-safe pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4">
      <ul className="pointer-events-auto flex w-full max-w-md items-center justify-between rounded-full border border-card/60 bg-card/70 p-1.5 shadow-2xl shadow-ink/15 backdrop-blur-2xl">
        {TABS.map(({ name, label, icon: Icon }) => {
          const isActive = active === name
          return (
            <li key={name} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(name)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex w-full flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-semibold transition',
                  isActive ? 'bg-ink text-ink-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className={cn('size-5', isActive && 'text-primary')} aria-hidden="true" />
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
