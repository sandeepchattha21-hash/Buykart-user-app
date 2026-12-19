import type { StoreName } from '@/lib/products'
import { cn } from '@/lib/utils'

const LOGOS: Record<StoreName, string | null> = {
  Amazon: '/brands/amazon.svg',
  Flipkart: '/brands/flipkart.svg',
  Myntra: null,
}

export function StoreLogo({ store, className }: { store: StoreName; className?: string }) {
  const src = LOGOS[store]
  if (src) return <img src={src} alt="" className={cn('h-3.5 w-auto object-contain', className)} />
  return (
    <span
      aria-hidden="true"
      className={cn('flex size-3.5 items-center justify-center rounded-sm bg-myntra text-[9px] font-black text-card', className)}
    >
      M
    </span>
  )
}

export function LowestStoreBadge({ store }: { store: StoreName }) {
  return (
    <span className="flex items-center gap-1.5 rounded-full border border-border bg-card/95 py-1 pl-1.5 pr-2 text-[10px] font-bold shadow-sm backdrop-blur">
      <StoreLogo store={store} className={store === 'Amazon' ? 'h-2.5' : undefined} />
      <span className="sr-only">Lowest on {store}</span>
      <span aria-hidden="true" className="text-muted-foreground">
        Lowest
      </span>
    </span>
  )
}
