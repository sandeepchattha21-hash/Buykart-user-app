import type { PricePoint, Product, StoreOffer } from './types'

export const inr = (value: number | null | undefined) =>
  value == null || Number.isNaN(value)
    ? '—'
    : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

const num = (v: unknown) => {
  const n = typeof v === 'string' ? Number(v) : (v as number)
  return typeof n === 'number' && Number.isFinite(n) ? n : null
}

export function productTitle(p: Product) {
  return p.title || p.name || 'Untitled product'
}

export function productImages(p: Product) {
  const list = [p.image_url, ...(Array.isArray(p.images) ? p.images : [])].filter(
    (src): src is string => typeof src === 'string' && src.length > 0,
  )
  return Array.from(new Set(list))
}

export function currentPrice(p: Product) {
  return num(p.current_price) ?? num(p.price)
}

export function mrpPrice(p: Product) {
  return num(p.mrp) ?? num(p.original_price)
}

export function discountPercent(p: Product) {
  const explicit = num(p.discount_percent)
  if (explicit != null) return Math.round(explicit)
  const price = currentPrice(p)
  const mrp = mrpPrice(p)
  if (price == null || mrp == null || mrp <= price) return null
  return Math.round(((mrp - price) / mrp) * 100)
}

export function buykartScore(p: Product) {
  return num(p.buykart_score) ?? num(p.score)
}

export function isFakeDiscount(p: Product) {
  return (p.deal_badge || '').toLowerCase().includes('fake')
}

export const STORES = ['Amazon', 'Flipkart', 'Myntra'] as const
export type StoreName = (typeof STORES)[number]

export function storeOffers(p: Product): StoreOffer[] {
  const offers: StoreOffer[] = []
  const pairs: [StoreName, unknown, string | null | undefined][] = [
    ['Amazon', p.amazon_price, p.amazon_url],
    ['Flipkart', p.flipkart_price, p.flipkart_url],
    ['Myntra', p.myntra_price, p.myntra_url],
  ]
  for (const [store, price, url] of pairs) {
    const n = num(price)
    if (n != null) offers.push({ store, price: n, url: url || null })
  }
  if (offers.length === 0) {
    const price = currentPrice(p)
    if (price != null) offers.push({ store: p.store_name || 'Best store', price, url: p.affiliate_url || null })
  }
  return offers.sort((a, b) => a.price - b.price)
}

export function lowestStore(p: Product): StoreName | null {
  const best = storeOffers(p)[0]
  return best && (STORES as readonly string[]).includes(best.store) ? (best.store as StoreName) : null
}

const LINK_HOSTS: Record<string, StoreName> = {
  'amazon.in': 'Amazon',
  'amazon.com': 'Amazon',
  'amzn.in': 'Amazon',
  'amzn.to': 'Amazon',
  'flipkart.com': 'Flipkart',
  'dl.flipkart.com': 'Flipkart',
  'myntra.com': 'Myntra',
}

const SLUG_NOISE = new Set(['dp', 'p', 'gp', 'product', 'buy', 'ref', 'itm', 's'])

export function parseProductLink(raw: string): { store: StoreName; query: string } | { error: string } {
  let url: URL
  try {
    url = new URL(raw.trim())
  } catch {
    return { error: 'That doesn’t look like a product link.' }
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return { error: 'Only web links are supported.' }
  const host = url.hostname.replace(/^(www|m)\./, '')
  const store = LINK_HOSTS[host]
  if (!store) return { error: 'Paste a link from Amazon, Flipkart or Myntra.' }

  const words = url.pathname
    .split('/')
    .filter((seg) => seg.includes('-') && !/^[A-Z0-9]{10}$/.test(seg))
    .flatMap((seg) => decodeURIComponent(seg).split('-'))
    .map((w) => w.trim())
    .filter((w) => w.length > 1 && !SLUG_NOISE.has(w.toLowerCase()) && !/^\d{5,}$/.test(w))
    .slice(0, 6)

  if (!words.length) return { error: 'Short links can’t be read. Open it in the app and copy the full link.' }
  return { store, query: words.join(' ') }
}

export function priceHistory(p: Product): PricePoint[] {
  let raw = p.price_history
  if (typeof raw === 'string') {
    try {
      raw = JSON.parse(raw)
    } catch {
      return []
    }
  }
  if (!Array.isArray(raw)) return []
  return raw
    .map((entry) => {
      const e = entry as Record<string, unknown>
      const price = num(e.price ?? e.value ?? e.amount)
      const date = (e.date ?? e.recorded_at ?? e.created_at ?? e.timestamp) as string | undefined
      return price != null && date ? { date: String(date), price } : null
    })
    .filter((x): x is PricePoint => x !== null)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export function safeExternalUrl(url: string | null | undefined) {
  if (!url) return null
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null
  } catch {
    return null
  }
}
