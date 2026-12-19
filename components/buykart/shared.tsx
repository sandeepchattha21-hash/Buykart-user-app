import { AlertTriangle, PackageOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BrandMark } from './brand'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span className="flex size-10 items-center justify-center rounded-2xl bg-ink p-1.5">
        <BrandMark size={28} />
      </span>
      <span className="text-xl font-extrabold tracking-tight">
        Buy<span className="text-primary">kart</span>
      </span>
    </span>
  )
}

export function ScoreRing({ score, size = 44, label = false }: { score: number | null; size?: number; label?: boolean }) {
  const value = Math.max(0, Math.min(100, score ?? 0))
  const stroke = size > 60 ? 7 : 4
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const tone = value >= 75 ? 'text-primary' : value >= 50 ? 'text-hot' : 'text-destructive'
  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-full bg-card"
      style={{ width: size, height: size }}
      role="img"
      aria-label={score == null ? 'Buykart Score unavailable' : `Buykart Score ${value} out of 100`}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
          className={cn(tone, 'transition-[stroke-dashoffset] duration-700')}
        />
      </svg>
      <span className="flex flex-col items-center leading-none">
        <span className={cn('font-mono font-bold', size > 60 ? 'text-2xl' : 'text-xs')}>
          {score == null ? '–' : value}
        </span>
        {label && <span className="mt-1 text-[10px] font-semibold tracking-wider text-muted-foreground">SCORE</span>}
      </span>
    </div>
  )
}

export function SectionError({ what, message }: { what: string; message?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-3xl border border-destructive/20 bg-destructive-soft p-4 text-sm">
      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        <p className="font-semibold">{`Couldn't load ${what}`}</p>
        {message && <p className="leading-relaxed text-muted-foreground">{message}</p>}
      </div>
    </div>
  )
}

export function SectionEmpty({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-3xl border border-dashed border-border bg-card p-5 text-sm text-muted-foreground">
      <PackageOpen className="size-5 shrink-0" aria-hidden="true" />
      <p>{text}</p>
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('shimmer rounded-3xl', className)} />
}

export function SectionTitle({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-lg font-bold tracking-tight text-balance">{title}</h2>
      {action}
    </div>
  )
}
