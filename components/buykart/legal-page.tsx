import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string
  updated: string
  sections: { heading: string; body: string[] }[]
}) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 px-4 pb-16 pt-4">
      <header className="sticky top-0 z-10 -mx-4 flex items-center gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur-xl">
        <Link
          href="/?tab=profile"
          aria-label="Back to profile"
          className="flex size-9 items-center justify-center rounded-full bg-card shadow-sm"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        <h1 className="text-lg font-bold">{title}</h1>
      </header>
      <p className="text-xs text-muted-foreground">Last updated {updated}</p>
      {sections.map((s) => (
        <section key={s.heading} className="flex flex-col gap-2 rounded-3xl border border-border bg-card p-5">
          <h2 className="font-bold">{s.heading}</h2>
          {s.body.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-muted-foreground text-pretty">
              {p}
            </p>
          ))}
        </section>
      ))}
    </main>
  )
}
