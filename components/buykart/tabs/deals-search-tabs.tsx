'use client'

import { useEffect, useRef, useState } from 'react'
import { Flame, Search } from 'lucide-react'
import { useProductSearch, useProducts } from '@/lib/queries'
import { discountPercent, isFakeDiscount } from '@/lib/products'
import { ProductGrid } from '../category-section'

export function DealsTab() {
  const { data, isLoading, error } = useProducts(undefined, 60)
  const deals = (data ?? [])
    .filter((p) => !isFakeDiscount(p))
    .sort((a, b) => (discountPercent(b) ?? 0) - (discountPercent(a) ?? 0))

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 rounded-3xl bg-hot p-5 text-hot-foreground">
        <Flame className="size-8 shrink-0" aria-hidden="true" />
        <div>
          <h1 className="text-xl font-bold">Hot Deals</h1>
          <p className="text-sm leading-relaxed opacity-90">Verified discounts only. Fake price hikes are filtered out.</p>
        </div>
      </div>
      <ProductGrid products={deals} isLoading={isLoading} error={error} emptyText="No verified deals right now." />
    </div>
  )
}

export function SearchTab({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery)
  const [debounced, setDebounced] = useState(initialQuery)
  const input = useRef<HTMLInputElement>(null)
  const { data, isLoading, error } = useProductSearch(debounced)

  useEffect(() => {
    setQuery(initialQuery)
    setDebounced(initialQuery)
  }, [initialQuery])

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query), 300)
    return () => clearTimeout(id)
  }, [query])

  useEffect(() => input.current?.focus(), [])

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Search</h1>
      <label htmlFor="tab-search" className="sr-only">
        Search products
      </label>
      <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
        <Search className="size-4 text-muted-foreground" aria-hidden="true" />
        <input
          id="tab-search"
          ref={input}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by product, brand or category"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      {debounced.trim().length < 2 ? (
        <p className="text-sm text-muted-foreground">Type at least 2 characters to compare prices.</p>
      ) : (
        <ProductGrid
          products={data}
          isLoading={isLoading}
          error={error}
          emptyText={`No results for "${debounced}".`}
        />
      )}
    </div>
  )
}
