import type { Metadata } from 'next'
import { LegalPage } from '@/components/buykart/legal-page'

export const metadata: Metadata = { title: 'Affiliate Disclosure — Buykart' }

export default function DisclosurePage() {
  return (
    <LegalPage
      title="Affiliate Disclosure"
      updated="December 2026"
      sections={[
        {
          heading: 'How Buykart earns',
          body: [
            'Some links in Buykart are affiliate links. When you buy through them, the store may pay Buykart a commission at no extra cost to you.',
          ],
        },
        {
          heading: 'Sharing the commission',
          body: [
            'On eligible orders of ₹1000 or more, Buykart shares 40% of the commission it receives with you as cashback in your wallet.',
          ],
        },
        {
          heading: 'Independence',
          body: [
            'Commissions never change the verdicts we show. Labels like "Asli Loot Deal", "Fake Discount Alert" and "Price High - Wait" are based on price history, not on payouts.',
            'Store names are trademarks of their respective owners. Buykart is not affiliated with or endorsed by them.',
          ],
        },
      ]}
    />
  )
}
