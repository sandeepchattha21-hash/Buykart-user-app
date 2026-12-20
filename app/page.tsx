import { Suspense } from 'react'
import { AppShell } from '@/components/buykart/app-shell'

export default function Page() {
  return (
    <Suspense>
      <AppShell />
    </Suspense>
  )
}
