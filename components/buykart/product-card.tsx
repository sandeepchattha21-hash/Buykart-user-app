'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { BadgeCheck, Heart, ImageOff, ShieldAlert, Star, Wallet } from 'lucide-react'
import type { Product } from '@/lib/types'
import {
  buykartScore,
  currentPrice,
  discountPercent,
  inr,
  isFakeDiscount,
  lowestStore,
  mrpPrice,
  productImages,
  productTitle,
} from '@/lib/products'
import { usePriceAlerts } from '@/lib/queries'
import { getSupabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { useAuth } from '../auth-provider'
import { ScoreRing } from './shared'
import { LowestStoreBadge } from './store-badge'

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.82.83-3-.2-.31a8.2 8.2 0 1 1 6.97 3.82Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.73 2.73 0 0 0-.85 2.03 4.74 4.74 0 0 0 1 2.52 10.86 10.86 0 0 0 4.16 3.68c1.55.67 2.16.73 2.93.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  )
}

function useWishlistToggle(productId: Product['id'], price: number | null) {
  const { user } = useAuth()
  const router = useRouter()
  const alerts = usePriceAlerts(user?.id)
  const [busy, setBusy] = useState(false)
  const saved = alerts.data?.find((a) => String(a.product_id) === String(productId))

  const toggle = async () => {
    if (!user) return router.push('/?tab=profile')
    if (busy) return
    setBusy(true)
    const supabase = getSupabase()
    const { error } = saved
      ? await supabase.from('price_alerts').delete().eq('id', saved.id).eq('user_id', user.id)
      : await supabase.from('price_alerts').insert({ user_id: user.id, product_id: productId, target_price: price })
    setBusy(false)
    if (error) console.warn('[buykart] wishlist update failed:', error.message)
    alerts.mutate()
  }

  return { saved: Boolean(saved), busy, toggle }
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const image = productImages(product)[0]
  const price = currentPrice(product)
  const mrp = mrpPrice(product)
  const discount = discountPercent(product)
  const cashback = Number(product.cashback_amount ?? 0)
  const fake = isFakeDiscount(product)
  const title = productTitle(product)
  const store = lowestStore(product)
  const wishlist = useWishlistToggle(product.id, price)

  const share = () => {
    const url = `${window.location.origin}/product/${product.id}`
    const text = `${title} for ${inr(price)} on Buykart — check the price history before you buy: ${url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <article
      className="animate-rise group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link href={`/product/${product.id}`} className="flex flex-1 flex-col active:scale-[0.99]">
        <div className="relative aspect-square bg-muted">
          {image ? (
            <img src={image} alt={title} className="size-full object-contain p-3 mix-blend-multiply" loading="lazy" />
          ) : (
            <div className="flex size-full items-center justify-center text-muted-foreground">
              <ImageOff className="size-8" aria-hidden="true" />
            </div>
          )}
          {product.rating != null && (
            <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-ink-foreground">
              {Number(product.rating).toFixed(1)}
              <Star className="size-3 fill-current text-hot" aria-hidden="true" />
              <span className="sr-only">stars</span>
            </span>
          )}
          <div className="absolute right-2 top-2">
            <ScoreRing score={buykartScore(product)} size={38} />
          </div>
          {store && (
            <div className="absolute bottom-2 left-2">
              <LowestStoreBadge store={store} />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-3">
          {product.brand && (
            <span className="w-fit rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {product.brand}
            </span>
          )}
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug">{title}</h3>
          <div className="flex flex-wrap items-baseline gap-x-1.5">
            <span className="font-mono text-base font-bold">{inr(price)}</span>
            {mrp != null && price != null && mrp > price && (
              <span className="font-mono text-xs text-muted-foreground line-through">{inr(mrp)}</span>
            )}
            {discount != null && discount > 0 && <span className="text-xs font-bold text-primary">{discount}% off</span>}
          </div>
          {cashback > 0 && (
            <span
              className="flex w-fit items-center gap-1 rounded-full bg-savings-soft px-2 py-1 text-[11px] font-semibold text-accent-foreground"
              title="Buykart shares 40% of its commission as cashback on orders of ₹1000+"
            >
              <Wallet className="size-3" aria-hidden="true" />+{inr(cashback)} cashback
            </span>
          )}
          <div className="mt-auto pt-1">
            {product.deal_badge && (
              <span
                className={cn(
                  'flex w-full items-center justify-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-bold',
                  fake ? 'bg-destructive-soft text-destructive' : 'bg-primary text-primary-foreground',
                )}
              >
                {fake ? (
                  <ShieldAlert className="size-3.5" aria-hidden="true" />
                ) : (
                  <BadgeCheck className="size-3.5" aria-hidden="true" />
                )}
                {product.deal_badge}
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="absolute right-2 top-[calc(theme(spacing.2)+44px)] flex flex-col gap-1.5">
        <button
          type="button"
          onClick={wishlist.toggle}
          disabled={wishlist.busy}
          aria-pressed={wishlist.saved}
          aria-label={wishlist.saved ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
          className="flex size-[38px] items-center justify-center rounded-full border border-border bg-card/95 shadow-sm backdrop-blur transition active:scale-90 disabled:opacity-60"
        >
          <Heart
            className={cn('size-4', wishlist.saved ? 'fill-destructive text-destructive' : 'text-foreground')}
            aria-hidden="true"
          />
        </button>
        <button
          type="button"
          onClick={share}
          aria-label={`Share ${title} on WhatsApp`}
          className="flex size-[38px] items-center justify-center rounded-full border border-border bg-card/95 text-whatsapp shadow-sm backdrop-blur transition active:scale-90"
        >
          <WhatsAppIcon className="size-4" />
        </button>
      </div>
    </article>
  )
}
