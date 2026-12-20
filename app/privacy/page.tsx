import type { Metadata } from 'next'
import { LegalPage } from '@/components/buykart/legal-page'

export const metadata: Metadata = { title: 'Privacy Policy — Buykart' }

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        {
          heading: 'What we collect',
          body: [
            'Your email address and an encrypted password when you create an account, the price alerts you set, your cashback wallet balance, and the UPI ID you provide when requesting a withdrawal.',
            'Anonymous click events when you open a partner store, so we can attribute cashback to your account.',
          ],
        },
        {
          heading: 'How we use it',
          body: [
            'To show your alerts, track and pay your cashback, and keep the service secure. We do not sell your personal data.',
          ],
        },
        {
          heading: 'Your data is private',
          body: [
            'Alerts, wallet balances and withdrawal requests are only visible to the signed-in owner. Logging out clears your data from this device.',
          ],
        },
        {
          heading: 'Your choices',
          body: [
            'You can delete alerts at any time, turn notifications off in Settings, or request account deletion through Help & Feedback.',
          ],
        },
      ]}
    />
  )
}
