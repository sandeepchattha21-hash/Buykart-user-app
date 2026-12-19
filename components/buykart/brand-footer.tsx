import Link from 'next/link'
import { BadgePercent, ShieldCheck, Store } from 'lucide-react'
import { BrandMark } from './brand'

const SOCIALS = [
  { name: 'Instagram', icon: '/brands/instagram.svg' },
  { name: 'Facebook', icon: '/brands/facebook.svg' },
  { name: 'X', icon: '/brands/x.svg' },
  { name: 'YouTube', icon: '/brands/youtube.svg' },
  { name: 'Telegram', icon: '/brands/telegram.svg' },
]

const TRUST = [
  { label: '100% Verified Deals', icon: ShieldCheck },
  { label: '40% Cashback Share', icon: BadgePercent },
  { label: 'All Top Stores', icon: Store },
]

export function BrandFooter() {
  return (
    <footer className="-mx-4 -mb-32 mt-2 flex flex-col items-center gap-7 rounded-t-[2.5rem] bg-ink px-6 pb-36 pt-10 text-center text-ink-foreground">
      <ul className="grid w-full grid-cols-3 gap-2">
        {TRUST.map(({ label, icon: Icon }) => (
          <li key={label} className="flex flex-col items-center gap-2 rounded-3xl bg-ink-foreground/5 px-2 py-4">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-semibold leading-snug text-balance">{label}</span>
          </li>
        ))}
      </ul>

      <p className="font-serif text-4xl leading-tight text-balance">
        Shop Smarter, <span className="italic text-primary">Save Bigger!</span>
      </p>

      <ul className="flex items-center gap-3" aria-label="Follow Buykart">
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <span
              title={`${s.name} — coming soon`}
              className="flex size-11 items-center justify-center rounded-full bg-card"
            >
              <img src={s.icon} alt={s.name} className="size-5" />
            </span>
          </li>
        ))}
      </ul>

      <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-ink-muted">
        <Link href="/privacy" className="hover:text-ink-foreground">Privacy</Link>
        <Link href="/terms" className="hover:text-ink-foreground">Terms</Link>
        <Link href="/disclosure" className="hover:text-ink-foreground">Affiliate Disclosure</Link>
      </nav>

      <div className="flex items-center gap-2 text-xs text-ink-muted">
        <BrandMark size={20} />
        <span>
          Powered by <span className="font-bold text-ink-foreground">Buykart</span>
        </span>
      </div>
    </footer>
  )
}
