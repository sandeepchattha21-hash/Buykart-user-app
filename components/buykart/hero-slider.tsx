'use client'

import { useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { useBanners } from '@/lib/queries'
import { safeExternalUrl } from '@/lib/products'
import type { Banner } from '@/lib/types'
import { cn } from '@/lib/utils'
import { SectionError, Skeleton } from './shared'

export function BannerImage({ banner, className }: { banner: Banner; className?: string }) {
  const href = safeExternalUrl(banner.link_url || banner.redirect_url)
  const content = (
    <div className={cn('relative size-full overflow-hidden rounded-3xl bg-ink', className)}>
      {banner.image_url && (
        <img src={banner.image_url} alt={banner.title || 'Buykart offer'} className="size-full object-cover" />
      )}
      {(banner.title || banner.subtitle) && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 text-ink-foreground">
          {banner.title && <p className="text-lg font-bold leading-tight text-balance">{banner.title}</p>}
          {banner.subtitle && <p className="text-xs text-ink-foreground/80">{banner.subtitle}</p>}
        </div>
      )}
    </div>
  )
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block size-full">
      {content}
    </a>
  ) : (
    content
  )
}

export function HeroSlider() {
  const { data, error, isLoading } = useBanners('hero')
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const count = data?.length ?? 0

  useEffect(() => {
    if (count < 2) return
    const id = setInterval(() => setActive((i) => (i + 1) % count), 4000)
    return () => clearInterval(id)
  }, [count])

  useEffect(() => {
    const el = track.current
    if (el) el.scrollTo({ left: el.clientWidth * active, behavior: 'smooth' })
  }, [active])

  if (isLoading) return <Skeleton className="aspect-[2/1] w-full" />
  if (error) return <SectionError what="offers" message={error.message} />
  if (!data || data.length === 0) {
    return (
      <div className="flex aspect-[2/1] w-full flex-col justify-end gap-1 rounded-3xl bg-ink p-5 text-ink-foreground">
        <Sparkles className="size-6 text-primary" aria-hidden="true" />
        <p className="text-lg font-bold text-balance">Fresh offers land here soon</p>
        <p className="text-xs text-ink-muted">Active hero banners will appear automatically.</p>
      </div>
    )
  }

  return (
    <section aria-roledescription="carousel" aria-label="Featured offers" className="flex flex-col gap-2.5">
      <div
        ref={track}
        className="no-scrollbar flex aspect-[2/1] w-full snap-x snap-mandatory overflow-x-auto rounded-3xl"
        onScroll={(e) => {
          const el = e.currentTarget
          const i = Math.round(el.scrollLeft / el.clientWidth)
          if (i !== active && Math.abs(el.scrollLeft - el.clientWidth * i) < 4) setActive(i)
        }}
      >
        {data.map((banner, i) => (
          <div
            key={banner.id}
            className="w-full shrink-0 snap-center"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            <BannerImage banner={banner} />
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className="flex justify-center gap-1.5">
          {data.map((banner, i) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show offer ${i + 1}`}
              aria-current={i === active}
              className={cn('h-1.5 rounded-full transition-all', i === active ? 'w-6 bg-primary' : 'w-1.5 bg-border')}
            />
          ))}
        </div>
      )}
    </section>
  )
}
