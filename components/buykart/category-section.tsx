'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { buykartScore, currentPrice, discountPercent } from '@/lib/products'
import { useBanners, useProducts } from '@/lib/queries'
import type { Banner, Product } from '@/lib/types'
import { cn } from '@/lib/utils'
import { BannerImage } from './hero-slider'
import { ProductCard } from './product-card'
import { SectionEmpty, SectionError, Skeleton } from './shared'

export function ProductGrid({
  products,
  isLoading,
  error,
  emptyText,
}: {
  products?: Product[]
  isLoading: boolean
  error?: Error
  emptyText: string
}) {
  if (error) return <SectionError what="products" message={error.message} />
  if (isLoading)
    return (
      <div className="grid grid-cols-2 gap-3" aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2 rounded-3xl bg-card p-2">
            <Skeleton className="aspect-square" />
            <Skeleton className="h-3 w-2/3 rounded-full" />
            <Skeleton className="h-4 w-1/2 rounded-full" />
            <Skeleton className="h-7 rounded-full" />
          </div>
        ))}
      </div>
    )
  if (!products?.length) return <SectionEmpty text={emptyText} />
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  )
}

export type SectionTone = 'hot' | 'sky' | 'rose' | 'mint' | 'sand'

const TONES: Record<SectionTone, { bg: string; banner: string; chip: string }> = {
  hot: { bg: 'bg-tone-hot', banner: 'from-hot to-[#FB923C]', chip: 'bg-hot text-hot-foreground' },
  sky: { bg: 'bg-tone-sky', banner: 'from-[#0284C7] to-[#38BDF8]', chip: 'bg-[#0284C7] text-card' },
  rose: { bg: 'bg-tone-rose', banner: 'from-[#E11D48] to-[#FB7185]', chip: 'bg-destructive text-card' },
  mint: { bg: 'bg-accent', banner: 'from-[#059669] to-primary', chip: 'bg-primary text-primary-foreground' },
  sand: { bg: 'bg-tone-hot', banner: 'from-ink to-[#334155]', chip: 'bg-ink text-ink-foreground' },
}

const FILTERS = ['All', 'Top Rated', 'Biggest Discount', 'Lowest Price'] as const
type Filter = (typeof FILTERS)[number]

function applyFilter(list: Product[] | undefined, filter: Filter) {
  if (!list || filter === 'All') return list
  const copy = [...list]
  if (filter === 'Top Rated') return copy.sort((a, b) => (buykartScore(b) ?? 0) - (buykartScore(a) ?? 0))
  if (filter === 'Biggest Discount') return copy.sort((a, b) => (discountPercent(b) ?? 0) - (discountPercent(a) ?? 0))
  return copy.sort((a, b) => (currentPrice(a) ?? Infinity) - (currentPrice(b) ?? Infinity))
}

function FallbackBanner({ tone, title, subtitle, image }: { tone: SectionTone; title: string; subtitle: string; image: string }) {
  return (
    <div className={cn('relative flex size-full items-center overflow-hidden rounded-3xl bg-gradient-to-br', TONES[tone].banner)}>
      <div className="relative z-10 flex max-w-[60%] flex-col gap-1.5 p-5 text-card">
        <p className="text-xl font-extrabold leading-tight text-balance">{title}</p>
        <p className="text-xs leading-relaxed text-card/85">{subtitle}</p>
        <span className="mt-1 flex w-fit items-center gap-1 rounded-full bg-card px-3 py-1 text-[11px] font-bold text-foreground">
          Explore <ArrowUpRight className="size-3" aria-hidden="true" />
        </span>
      </div>
      <img
        src={image}
        alt=""
        className="absolute -right-4 bottom-0 h-[115%] w-auto rotate-6 rounded-3xl object-cover shadow-2xl shadow-ink/30"
      />
    </div>
  )
}

export function CategorySection({
  category,
  heading,
  tone = 'mint',
  bannerTitle,
  bannerSubtitle,
  bannerImage,
  sort,
  limit = 4,
}: {
  category?: string
  heading: string
  tone?: SectionTone
  bannerTitle: string
  bannerSubtitle: string
  bannerImage: string
  sort?: 'discount'
  limit?: number
}) {
  const [filter, setFilter] = useState<Filter>('All')
  const banners = useBanners('category')
  const products = useProducts(category, sort ? limit * 2 : limit)
  const match = (b: Banner) =>
    category ? (b.category || b.title || '').toLowerCase().includes(category.toLowerCase()) : /hot|deal/i.test(b.title || '')
  const banner = banners.data?.find(match)

  const list = useMemo(() => {
    const base = sort
      ? [...(products.data ?? [])].sort((a, b) => (discountPercent(b) ?? 0) - (discountPercent(a) ?? 0)).slice(0, limit)
      : products.data
    return applyFilter(base, filter)
  }, [products.data, filter, sort, limit])

  return (
    <section className={cn('-mx-4 flex flex-col gap-4 px-4 py-6 sm:mx-0 sm:rounded-3xl', TONES[tone].bg)} aria-label={heading}>
      <div className="flex items-center gap-2">
        <span className={cn('h-5 w-1.5 rounded-full', TONES[tone].chip)} aria-hidden="true" />
        <h2 className="text-sm font-extrabold tracking-[0.14em]">{heading}</h2>
      </div>
      <div className="aspect-[2.4/1] w-full">
        {banners.isLoading ? (
          <Skeleton className="size-full" />
        ) : banner ? (
          <BannerImage banner={banner} />
        ) : (
          <FallbackBanner tone={tone} title={bannerTitle} subtitle={bannerSubtitle} image={bannerImage} />
        )}
      </div>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="group" aria-label={`Filter ${heading}`}>
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
              filter === f ? cn('border-transparent', TONES[tone].chip) : 'border-border bg-card text-foreground',
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <ProductGrid
        products={list}
        isLoading={products.isLoading}
        error={products.error}
        emptyText={`No ${(category ?? 'hot').toLowerCase()} deals yet. Check back soon.`}
      />
    </section>
  )
}
