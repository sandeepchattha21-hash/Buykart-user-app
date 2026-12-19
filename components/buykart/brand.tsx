'use client'

import { useState } from 'react'
import { safeExternalUrl } from '@/lib/products'
import { useAppSettings } from '@/lib/queries'
import { cn } from '@/lib/utils'

export function BuykartBagSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="18" width="52" height="42" rx="12" fill="#10B981" />
      <path d="M22 22v-6a10 10 0 0 1 20 0v6" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M24 28h10.5a6.5 6.5 0 0 1 2.2 12.6A7 7 0 0 1 35 54H24V28Zm6 5v6.5h4a3.25 3.25 0 0 0 0-6.5h-4Zm0 11v5.5h5a2.75 2.75 0 0 0 0-5.5h-5Z"
        fill="#0F172A"
      />
    </svg>
  )
}

/** Dynamic logo from app_settings.app_logo_url, falling back to the built-in bag mark. */
export function BrandMark({ size, className }: { size: number; className?: string }) {
  const { data } = useAppSettings()
  const [failed, setFailed] = useState(false)
  const src = safeExternalUrl(data?.app_logo_url)

  return (
    <span
      className={cn('flex shrink-0 items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      {src && !failed ? (
        <img src={src} alt="" className="size-full rounded-[28%] object-contain" onError={() => setFailed(true)} />
      ) : (
        <BuykartBagSvg className="size-full" />
      )}
    </span>
  )
}
