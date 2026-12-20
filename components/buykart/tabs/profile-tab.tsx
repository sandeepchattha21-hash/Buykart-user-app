'use client'

import { LogOut, UserRound } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { AuthForm } from '../profile/auth-form'
import { SettingsCard } from '../profile/settings'
import { ReferralCard, WalletCard } from '../profile/wallet'
import { Skeleton } from '../shared'

export function ProfileTab() {
  const { user, loading, signOut } = useAuth()

  if (loading) return <Skeleton className="h-96" />

  return (
    <div className="flex flex-col gap-4">
      {user ? (
        <>
          <section className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5" aria-label="Profile">
            <span className="flex size-14 items-center justify-center rounded-full bg-savings-soft text-accent-foreground">
              <UserRound className="size-7" aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col">
              <h1 className="truncate text-lg font-bold">{user.email}</h1>
              <p className="text-xs text-muted-foreground">
                Member since {new Date(user.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </section>
          <ReferralCard user={user} />
          <WalletCard user={user} />
        </>
      ) : (
        <AuthForm />
      )}

      <SettingsCard />

      {user && (
        <button
          type="button"
          onClick={signOut}
          className="flex items-center justify-center gap-2 rounded-full border border-destructive/30 bg-destructive-soft py-3.5 font-semibold text-destructive transition active:scale-[0.98]"
        >
          <LogOut className="size-4" aria-hidden="true" />
          Log out
        </button>
      )}
      <p className="text-center text-xs text-muted-foreground">Buykart v1.0 · Prices update from partner stores.</p>
    </div>
  )
}
