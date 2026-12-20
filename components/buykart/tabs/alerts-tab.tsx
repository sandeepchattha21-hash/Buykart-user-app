'use client'

import Link from 'next/link'
import { BellOff, BellRing, Trash2 } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { usePriceAlerts, useProductsByIds } from '@/lib/queries'
import { currentPrice, inr, productImages, productTitle } from '@/lib/products'
import { getSupabase } from '@/lib/supabase'
import { SectionEmpty, SectionError, Skeleton } from '../shared'

export function AlertsTab({ onLogin }: { onLogin: () => void }) {
  const { user } = useAuth()
  const alerts = usePriceAlerts(user?.id)
  const products = useProductsByIds((alerts.data ?? []).map((a) => a.product_id))

  if (!user) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center">
        <BellRing className="size-10 text-primary" aria-hidden="true" />
        <h1 className="text-xl font-bold">Your price alerts</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Log in to save products and get notified when prices drop.
        </p>
        <button
          type="button"
          onClick={onLogin}
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground"
        >
          Log in to continue
        </button>
      </div>
    )
  }

  const remove = async (id: string | number) => {
    const { error } = await getSupabase().from('price_alerts').delete().eq('id', id).eq('user_id', user.id)
    if (!error) alerts.mutate((list) => list?.filter((a) => a.id !== id), { revalidate: false })
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Watchlist & Price Alerts</h1>
      {alerts.error ? (
        <SectionError what="alerts" message={alerts.error.message} />
      ) : alerts.isLoading ? (
        <Skeleton className="h-24" />
      ) : !alerts.data?.length ? (
        <SectionEmpty text="No alerts yet. Open a product and tap Set Alert." />
      ) : (
        <ul className="flex flex-col gap-3">
          {alerts.data.map((alert) => {
            const product = products.data?.find((p) => String(p.id) === String(alert.product_id))
            const price = product ? currentPrice(product) : null
            const hit = price != null && alert.target_price != null && price <= alert.target_price
            return (
              <li key={alert.id} className="flex items-center gap-3 rounded-3xl border border-border bg-card p-3">
                <Link href={`/product/${alert.product_id}`} className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="size-16 shrink-0 overflow-hidden rounded-2xl bg-muted">
                    {product && productImages(product)[0] && (
                      <img src={productImages(product)[0]} alt="" className="size-full object-contain p-1.5" />
                    )}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="truncate text-sm font-semibold">
                      {product ? productTitle(product) : `Product #${alert.product_id}`}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Now <b className="font-mono text-foreground">{inr(price)}</b> · Target{' '}
                      <b className="font-mono text-foreground">{inr(alert.target_price)}</b>
                    </span>
                    {hit && (
                      <span className="w-fit rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                        Target reached
                      </span>
                    )}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => remove(alert.id)}
                  aria-label="Remove alert"
                  className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-destructive-soft hover:text-destructive"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <BellOff className="size-3.5" aria-hidden="true" />
        Alerts are private to your account.
      </p>
    </div>
  )
}
