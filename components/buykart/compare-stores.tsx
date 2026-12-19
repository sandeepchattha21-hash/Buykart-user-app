'use client'

import { ArrowUpRight } from 'lucide-react'
import { useProducts } from '@/lib/queries'
import { inr, STORES, storeOffers, type StoreName } from '@/lib/products'
import { cn } from '@/lib/utils'
import { SectionTitle } from './shared'

const STORE_STYLES: Record<StoreName, string> = {
  Amazon: 'from-amber-50 to-orange-100 text-orange-950',
  Flipkart: 'from-sky-50 to-blue-100 text-blue-950',
  Myntra: 'from-pink-50 to-rose-100 text-rose-950',
}

export function CompareStores({ onExplore }: { onExplore: () => void }) {
  const { data } = useProducts(undefined, 60)

  const startingPrice = (store: StoreName) => {
    const prices = (data ?? []).flatMap((p) => storeOffers(p).filter((o) => o.store === store).map((o) => o.price))
    return prices.length ? Math.min(...prices) : null
  }

  return (
    <section className="flex flex-col gap-3" aria-label="Compare across stores">
      <SectionTitle title="Compare Across Stores" />
      <div className="grid grid-cols-3 gap-3">
        {STORES.map((store) => {
          const price = startingPrice(store)
          return (
            <button
              key={store}
              type="button"
              onClick={onExplore}
              className={cn(
                'flex flex-col items-start gap-3 rounded-3xl bg-gradient-to-br p-3.5 text-left transition active:scale-95',
                STORE_STYLES[store],
              )}
            >
              <span className="flex w-full items-center justify-between">
                <span className="text-sm font-bold">{store}</span>
                <ArrowUpRight className="size-4 opacity-60" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">Starting at</span>
                <span className="font-mono text-base font-bold">{price == null ? '—' : inr(price)}</span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
