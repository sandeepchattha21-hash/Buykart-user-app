'use client'

import { useCallback } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { BottomDock, TopHeader, type TabName } from './chrome'
import { SplashScreen } from './splash-screen'
import { AlertsTab } from './tabs/alerts-tab'
import { DealsTab, SearchTab } from './tabs/deals-search-tabs'
import { HomeTab } from './tabs/home-tab'
import { ProfileTab } from './tabs/profile-tab'

const VALID: TabName[] = ['home', 'deals', 'search', 'alerts', 'profile']

export function AppShell() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get('tab') as TabName | null
  const tab: TabName = raw && VALID.includes(raw) ? raw : 'home'
  const query = params.get('q') ?? ''

  const navigate = useCallback(
    (next: TabName, q?: string) => {
      const sp = new URLSearchParams()
      if (next !== 'home') sp.set('tab', next)
      if (q) sp.set('q', q)
      const qs = sp.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
      window.scrollTo({ top: 0 })
    },
    [pathname, router],
  )

  return (
    <div className="mx-auto min-h-dvh max-w-2xl">
      <SplashScreen />
      <TopHeader onNavigate={navigate} />
      <main className="px-4 pb-32 pt-4">
        {tab === 'home' && <HomeTab onExploreDeals={() => navigate('deals')} />}
        {tab === 'deals' && <DealsTab />}
        {tab === 'search' && <SearchTab initialQuery={query} />}
        {tab === 'alerts' && <AlertsTab onLogin={() => navigate('profile')} />}
        {tab === 'profile' && <ProfileTab />}
      </main>
      <BottomDock active={tab} onChange={(t) => navigate(t)} />
    </div>
  )
}
