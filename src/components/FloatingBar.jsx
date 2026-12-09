import { MessageSquare, Phone } from 'lucide-react'
import { WhatsAppIcon, cx } from '../lib/utils'

export default function FloatingBar({ cfg }) {
  const business = cfg.business
  const message = encodeURIComponent(`Hi ${business.shortName}! I have a question about `)
  const actions = [
    {
      href: `tel:${business.phoneIntl}`,
      label: `Call ${business.phone}`,
      icon: Phone,
      cls: 'bg-[var(--primary)] text-white',
    },
    {
      href: `https://wa.me/${business.whatsapp}?text=${message}`,
      label: 'Chat on WhatsApp',
      icon: WhatsAppIcon,
      cls: 'bg-[#128C4A] text-white',
      external: true,
    },
    {
      href: `sms:${business.sms}?&body=${message}`,
      label: 'Send an SMS',
      icon: MessageSquare,
      cls: 'bg-[var(--accent)] text-white',
    },
  ]

  return (
    <div
      className="fixed bottom-4 right-4 z-[65] flex flex-col items-end gap-2.5"
      aria-label="Quick contact"
    >
      {actions.map(({ href, label, icon: ActionIcon, cls, external }) => (
        <a
          key={label}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={label}
          title={label}
          className={cx(
            'group flex h-14 items-center gap-2 rounded-full px-4 shadow-lg ring-1 ring-black/5 transition hover:scale-[1.03]',
            cls,
          )}
        >
          <ActionIcon className="h-6 w-6" aria-hidden="true" />
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[180px] sm:inline">
            {label}
          </span>
        </a>
      ))}
    </div>
  )
}
