import { Mail, MapPin, PawPrint } from 'lucide-react'
import { FacebookIcon, InstagramIcon, formatLocation, navItems } from '../lib/utils'
import { Container } from './ui'
import OpeningHours from './OpeningHours'

export default function Footer({ cfg, demo, go, openPrivacy }) {
  const business = cfg.business
  const shownLocations = demo.addons.multiLocation ? cfg.locations : cfg.locations.slice(0, 1)

  return (
    <footer className="bg-[var(--primary-dark)] pb-28 pt-14 text-white/85 sm:pb-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 font-heading text-xl font-semibold text-white">
              <PawPrint className="h-5 w-5 text-[var(--highlight)]" aria-hidden="true" />{' '}
              {business.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed">{business.tagline}.</p>
            <div className="mt-5 flex gap-2">
              <a
                href={cfg.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={cfg.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${business.email}`}
                aria-label="Email us"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {shownLocations.map((loc) => (
            <div key={loc.id}>
              <p className="text-sm font-bold uppercase tracking-wider text-[var(--highlight)]">
                {loc.name}
              </p>
              <p className="mt-3 text-sm">
                {formatLocation(loc, demo.isHomeBased, business.serviceRadius)}
              </p>
              <a
                href={`tel:${loc.phoneIntl}`}
                className="mt-1 inline-block text-sm font-semibold text-white hover:underline"
              >
                {loc.phone}
              </a>
              <div className="mt-3 text-white/80">
                <OpeningHours hours={loc.hours} compact />
              </div>
            </div>
          ))}

          <nav aria-label="Footer">
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--highlight)]">
              Explore
            </p>
            <ul className="mt-3 grid gap-1 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      go(item.id)
                    }}
                    className="inline-flex min-h-[32px] items-center hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name} · {business.abn}
          </p>
          <div className="flex gap-4">
            <button
              onClick={openPrivacy}
              className="min-h-[32px] hover:text-white hover:underline"
            >
              Privacy Policy
            </button>
            <span>Website by Devsloop</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
