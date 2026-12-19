'use client'

import { cn } from '@/lib/utils'

export const CATEGORIES = [
  { name: 'All', image: '/categories/all.png' },
  { name: 'Mobiles', image: '/categories/mobiles.png' },
  { name: 'Fashion', image: '/categories/fashion.png' },
  { name: 'Beauty', image: '/categories/beauty.png' },
  { name: 'Home', image: '/categories/home.png' },
  { name: 'Electronics', image: '/categories/electronics.png' },
] as const

export type CategoryName = (typeof CATEGORIES)[number]['name']

export function CategoryScroller({
  active,
  onChange,
}: {
  active: CategoryName
  onChange: (c: CategoryName) => void
}) {
  return (
    <nav aria-label="Categories" className="-mx-4">
      <ul className="no-scrollbar flex gap-4 overflow-x-auto px-4 py-1">
        {CATEGORIES.map((c) => {
          const isActive = c.name === active
          return (
            <li key={c.name} className="shrink-0">
              <button
                type="button"
                onClick={() => onChange(c.name)}
                aria-pressed={isActive}
                className="flex w-16 flex-col items-center gap-1.5"
              >
                <span
                  className={cn(
                    'flex size-16 items-center justify-center rounded-full p-0.5 ring-2 ring-offset-2 ring-offset-background transition',
                    isActive ? 'ring-primary' : 'ring-transparent',
                  )}
                >
                  <img src={c.image} alt="" className="size-full rounded-full object-cover" />
                </span>
                <span className={cn('text-xs font-semibold', isActive ? 'text-primary' : 'text-muted-foreground')}>
                  {c.name}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
