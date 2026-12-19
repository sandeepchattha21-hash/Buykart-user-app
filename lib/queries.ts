'use client'

import useSWR from 'swr'
import { getSupabase } from './supabase'
import type { AppSettings, Banner, PartnerStore, PriceAlert, Product, UserWallet, WithdrawalRequest } from './types'

const bySortOrder = <T extends { sort_order?: number | null }>(rows: T[]) =>
  [...rows].sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999))

async function unwrap<T>(promise: PromiseLike<{ data: T | null; error: { message: string } | null }>) {
  const { data, error } = await promise
  if (error) throw new Error(error.message)
  return data as T
}

export const DEFAULT_TAGLINE = 'Shop Smarter, Save Bigger!'

export function useAppSettings() {
  return useSWR(
    'app_settings',
    async () => unwrap<AppSettings | null>(getSupabase().from('app_settings').select('*').eq('id', 1).maybeSingle()),
    { revalidateOnFocus: false, dedupingInterval: 60_000 },
  )
}

export function useBanners(type: 'hero' | 'category') {
  return useSWR(['banners', type], async () => {
    const rows = await unwrap<Banner[]>(
      getSupabase().from('banners').select('*').eq('banner_type', type).eq('is_active', true),
    )
    return bySortOrder(rows ?? [])
  })
}

export function usePartnerStores() {
  return useSWR('partner_stores', async () => {
    const rows = await unwrap<PartnerStore[]>(
      getSupabase().from('partner_stores').select('*').eq('is_active', true).limit(12),
    )
    return bySortOrder(rows ?? []).slice(0, 12)
  })
}

export function useProducts(category?: string, limit = 6) {
  return useSWR(['products', category ?? 'all', limit], async () => {
    let query = getSupabase().from('products').select('*').limit(limit)
    if (category && category !== 'All') query = query.ilike('category', category)
    return (await unwrap<Product[]>(query)) ?? []
  })
}

export function useProduct(id: string) {
  return useSWR(['product', id], async () =>
    unwrap<Product>(getSupabase().from('products').select('*').eq('id', id).single()),
  )
}

export function useProductSearch(term: string) {
  const q = term.trim()
  return useSWR(q.length >= 2 ? ['search', q] : null, async () => {
    const safe = q.replace(/[%_,()]/g, ' ')
    return (
      (await unwrap<Product[]>(
        getSupabase()
          .from('products')
          .select('*')
          .or(`title.ilike.%${safe}%,brand.ilike.%${safe}%,category.ilike.%${safe}%`)
          .limit(30),
      )) ?? []
    )
  })
}

export function useProductsByIds(ids: (string | number)[]) {
  return useSWR(ids.length ? ['products-by-ids', ...ids] : null, async () =>
    (await unwrap<Product[]>(getSupabase().from('products').select('*').in('id', ids))) ?? [],
  )
}

export function usePriceAlerts(userId: string | undefined) {
  return useSWR(userId ? ['price_alerts', userId] : null, async () =>
    (await unwrap<PriceAlert[]>(
      getSupabase().from('price_alerts').select('*').eq('user_id', userId!).order('created_at', { ascending: false }),
    )) ?? [],
  )
}

export function useWallet(userId: string | undefined) {
  return useSWR(userId ? ['user_wallets', userId] : null, async () =>
    unwrap<UserWallet | null>(getSupabase().from('user_wallets').select('*').eq('user_id', userId!).maybeSingle()),
  )
}

export function useWithdrawals(userId: string | undefined) {
  return useSWR(userId ? ['withdrawal_requests', userId] : null, async () =>
    (await unwrap<WithdrawalRequest[]>(
      getSupabase()
        .from('withdrawal_requests')
        .select('*')
        .eq('user_id', userId!)
        .order('created_at', { ascending: false }),
    )) ?? [],
  )
}

export function logStoreClick(store: { id: string | number; name: string }, userId?: string) {
  void getSupabase()
    .from('click_analytics')
    .insert({ store_id: store.id, store_name: store.name, user_id: userId ?? null })
    .then(({ error }) => {
      if (error) console.warn('[buykart] click log failed:', error.message)
    })
}
