import { useState } from 'react'
import {
  BadgeCheck,
  ChevronRight,
  MapPin,
  Menu,
  PawPrint,
  Phone,
  ShoppingBag,
  X,
} from 'lucide-react'
import { cx, formatLocation, navItems } from '../lib/utils'
import { Button, Container } from './ui'

export default function Header({ page, go, cfg, demo, openStock }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const business = cfg.business
  const mainLocation = cfg.locations[0]

  const navigate = (id) => {
    go(id)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-[60] border-b border-[var(--border)] bg-white/95 backdrop-blur">
      <div className="bg-[var(--primary)] text-white">
        <Container className="flex min-h-[36px] items-center justify-between gap-3 text-xs">
          <p className="flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--highlight)]" aria-hidden="true" />
            <span className="truncate">
              {demo.isHomeBased
                ? `${business.suburb}, ${business.state} · ${business.serviceRadius}`
                : formatLocation(mainLocation, false)}
            </span>
          </p>
          <a
            href={`tel:${business.phoneIntl}`}
            className="hidden shrink-0 items-center gap-1.5 font-semibold hover:underline sm:flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {business.phone}
          </a>
        </Container>
      </div>

      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            navigate('home')
          }}
          className="flex items-center gap-2.5"
          aria-label={`${business.name} home`}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--primary)] text-[var(--highlight)]">
            <PawPrint className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-lg font-semibold text-[var(--ink)]">
              {business.shortName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
              & Co. · {business.suburb}
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(item.id)
                  }}
                  aria-current={page === item.id ? 'page' : undefined}
                  className={cx(
                    'inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-semibold transition',
                    page === item.id
                      ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                      : 'text-stone-700 hover:text-[var(--primary)]',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => openStock()}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Click & Collect
          </Button>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-[var(--border)] bg-white lg:hidden"
        >
          <Container className="grid gap-1 py-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(item.id)
                }}
                aria-current={page === item.id ? 'page' : undefined}
                className={cx(
                  'flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-semibold',
                  page === item.id
                    ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                    : 'text-stone-800 hover:bg-stone-50',
                )}
              >
                {item.label}
                <ChevronRight className="h-4 w-4 text-stone-400" aria-hidden="true" />
              </a>
            ))}
            <Button
              size="lg"
              className="mt-2 w-full"
              onClick={() => {
                setMenuOpen(false)
                openStock()
              }}
            >
              <BadgeCheck className="h-5 w-5" aria-hidden="true" /> Check Stock / Click & Collect
            </Button>
          </Container>
        </nav>
      )}
    </header>
  )
}
