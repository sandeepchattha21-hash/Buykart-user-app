export type Banner = {
  id: string | number
  title?: string | null
  subtitle?: string | null
  image_url?: string | null
  link_url?: string | null
  redirect_url?: string | null
  banner_type: 'hero' | 'category' | string
  category?: string | null
  is_active?: boolean
  sort_order?: number | null
}

export type PartnerStore = {
  id: string | number
  name: string
  logo_url?: string | null
  bg_color?: string | null
  badge_text?: string | null
  affiliate_url?: string | null
  is_active?: boolean
  sort_order?: number | null
}

export type AppSettings = {
  id: number
  app_logo_url?: string | null
  app_tagline?: string | null
  min_order_for_cashback?: number | null
  user_cashback_percentage?: number | null
  min_withdrawal_amount?: number | null
}

export type PricePoint = { date: string; price: number }

export type StoreOffer = { store: string; price: number; url: string | null }

export type Product = {
  id: string | number
  title?: string | null
  name?: string | null
  brand?: string | null
  category?: string | null
  image_url?: string | null
  images?: string[] | null
  rating?: number | null
  buykart_score?: number | null
  score?: number | null
  current_price?: number | null
  price?: number | null
  mrp?: number | null
  original_price?: number | null
  discount_percent?: number | null
  cashback_amount?: number | null
  deal_badge?: string | null
  bank_offer_text?: string | null
  affiliate_url?: string | null
  store_name?: string | null
  amazon_price?: number | null
  amazon_url?: string | null
  flipkart_price?: number | null
  flipkart_url?: string | null
  myntra_price?: number | null
  myntra_url?: string | null
  price_history?: unknown
  created_at?: string | null
  is_active?: boolean | null
}

export type PriceAlert = {
  id: string | number
  user_id: string
  product_id: string | number
  target_price?: number | null
  created_at?: string | null
}

export type UserWallet = {
  user_id: string
  pending_balance?: number | null
  available_balance?: number | null
  referral_code?: string | null
}

export type WithdrawalRequest = {
  id: string | number
  user_id: string
  amount: number
  upi_id: string
  status?: string | null
  created_at?: string | null
}
