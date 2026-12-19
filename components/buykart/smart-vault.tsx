'use client'

import { Store, Vault } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { logStoreClick, usePartnerStores } from '@/lib/queries'
import { safeExternalUrl } from '@/lib/products'
import { SectionError } from './shared'

export function SmartVault() {
  const { data, error, isLoading } = usePartnerStores()
  const { user } = useAuth()

  return (
    <section aria-labelledby="vault-title" className="flex flex-col gap-4 rounded-3xl bg-ink p-5 text-ink-foreground">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Vault className="size-5" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-0.5">
          <h2 id="vault-title" className="text-lg font-bold tracking-tight">
            Buykart Smart Vault
          </h2>
          <p className="text-xs leading-relaxed text-ink-muted text-pretty">
            Shop across top apps & unlock extra cashback on ₹1000+ orders
          </p>
        </div>
      </div>

      {error ? (
        <SectionError what="partner stores" message={error.message} />
      ) : isLoading ? (
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-2xl bg-ink-foreground/10" />
          ))}
        </div>
      ) : !data?.length ? (
        <p className="text-sm text-ink-muted">Partner stores will appear here once they are activated.</p>
      ) : (
        <ul className="grid grid-cols-4 gap-x-3 gap-y-4">
          {data.map((store) => {
            const href = safeExternalUrl(store.affiliate_url)
            return (
              <li key={store.id}>
                <a
                  href={href ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!href}
                  onClick={(e) => {
                    if (!href) return e.preventDefault()
                    logStoreClick(store, user?.id)
                  }}
                  className="flex flex-col items-center gap-1.5 transition active:scale-95"
                >
                  <span
                    className="relative flex aspect-square w-full items-center justify-center rounded-2xl p-2.5"
                    style={{ backgroundColor: store.bg_color || 'var(--card)' }}
                  >
                    {store.logo_url ? (
                      <img src={store.logo_url} alt="" className="size-full object-contain" />
                    ) : (
                      <Store className="size-6 text-ink" aria-hidden="true" />
                    )}
                    {store.badge_text && (
                      <span className="absolute -right-1.5 -top-1.5 rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-bold text-primary-foreground shadow">
                        {store.badge_text}
                      </span>
                    )}
                  </span>
                  <span className="w-full truncate text-center text-[11px] font-medium text-ink-foreground/90">
                    {store.name}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
