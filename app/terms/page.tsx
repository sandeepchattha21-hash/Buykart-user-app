import type { Metadata } from 'next'
import { LegalPage } from '@/components/buykart/legal-page'

export const metadata: Metadata = { title: 'Terms of Use — Buykart' }

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="December 2026"
      sections={[
        {
          heading: 'The service',
          body: [
            'Buykart helps you compare prices across third-party stores. Purchases are made directly with those stores, which are responsible for products, delivery, returns and refunds.',
          ],
        },
        {
          heading: 'Prices & accuracy',
          body: [
            'Prices, offers and the Buykart Score are indicative and may change at any time on the store side. Always confirm the final price before paying.',
          ],
        },
        {
          heading: 'Cashback',
          body: [
            'Cashback is credited as pending once a qualifying order is tracked and becomes available after the store confirms it. Cancelled or returned orders are not eligible. The minimum withdrawal is ₹250.',
          ],
        },
        {
          heading: 'Fair use',
          body: ['Misuse such as fake referrals or self-referral may lead to forfeited cashback and account suspension.'],
        },
      ]}
    />
  )
}
