import { useCallback, useEffect, useMemo, useState } from 'react'
import { siteConfig, defaultAddons } from './config/business'
import { buildTheme } from './config/themes'
import { useSeo } from './lib/utils'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingBar from './components/FloatingBar'
import BookingModal from './components/BookingModal'
import DemoPanel from './components/DemoPanel'
import { Modal } from './components/ui'
import Home from './pages/Home'
import Products from './pages/Products'
import Brands from './pages/Brands'
import Services from './pages/Services'
import About from './pages/About'
import Visit from './pages/Visit'

const STORAGE_KEY = 'harbourside-demo-settings-v1'

const defaultSettings = {
  addons: { ...defaultAddons },
  isHomeBased: false,
  themeId: 'harbourside',
  fontPairId: 'fraunces-inter',
  businessName: '',
  suburb: '',
  phone: '',
}

function loadSettings() {
  if (typeof window === 'undefined') return defaultSettings
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null')
    if (!stored) return defaultSettings
    return {
      ...defaultSettings,
      ...stored,
      addons: { ...defaultAddons, ...(stored.addons || {}) },
    }
  } catch {
    return defaultSettings
  }
}

const validPages = ['home', 'products', 'brands', 'services', 'about', 'visit']

function pageFromHash() {
  const hash = window.location.hash.replace('#', '')
  return validPages.includes(hash) ? hash : 'home'
}

function toIntlPhone(phone) {
  const digits = phone.replace(/[^\d+]/g, '')
  if (!digits) return ''
  if (digits.startsWith('+')) return digits
  if (digits.startsWith('0')) return `+61${digits.slice(1)}`
  if (digits.startsWith('61')) return `+${digits}`
  return digits
}

export default function App() {
  const [settings, setSettings] = useState(loadSettings)
  const [page, setPage] = useState(pageFromHash)
  const [pageParams, setPageParams] = useState({})
  const [stockState, setStockState] = useState({ open: false, mode: 'stock' })
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const applySettings = useCallback((updater) => {
    setSettings((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      return next ?? defaultSettings
    })
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }, [settings])

  const go = useCallback((id, params = {}) => {
    setPage(id)
    setPageParams(params)
    window.history.replaceState(null, '', `#${id}`)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (validPages.includes(hash)) {
        setPage(hash)
        setPageParams({})
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const theme = useMemo(
    () => buildTheme(settings.themeId, settings.fontPairId),
    [settings.themeId, settings.fontPairId],
  )

  const cfg = useMemo(() => {
    const business = { ...siteConfig.business }
    const name = settings.businessName.trim()
    const suburb = settings.suburb.trim()
    const phone = settings.phone.trim()

    if (name) {
      business.name = name
      business.shortName = name.replace(/& Co\.?$/i, '').trim() || name
    }
    if (suburb) business.suburb = suburb
    if (phone) {
      business.phone = phone
      const intl = toIntlPhone(phone)
      if (intl) business.phoneIntl = intl
    }

    const locations = siteConfig.locations.map((loc, index) =>
      index === 0
        ? {
            ...loc,
            ...(suburb ? { suburb } : {}),
            ...(phone
              ? { phone, phoneIntl: toIntlPhone(phone) || loc.phoneIntl }
              : {}),
          }
        : loc,
    )

    return {
      ...siteConfig,
      theme,
      business,
      locations,
      addons: settings.addons,
    }
  }, [settings, theme])

  const demo = useMemo(
    () => ({ isHomeBased: settings.isHomeBased, addons: settings.addons }),
    [settings.isHomeBased, settings.addons],
  )

  useSeo(page, cfg, demo.isHomeBased)

  const openStock = useCallback((product = null) => {
    setStockState({ open: true, product, mode: 'stock' })
  }, [])

  const openBooking = useCallback((options = {}) => {
    const next = typeof options === 'string' ? { locationId: options } : options
    setStockState({
      open: true,
      mode: 'booking',
      locationId: next.locationId || null,
      service: next.service || null,
    })
  }, [])

  const closeModal = useCallback(() => {
    setStockState((current) => ({ ...current, open: false }))
  }, [])

  const themeStyle = {
    '--primary': theme.primary,
    '--primary-dark': theme.primaryDark,
    '--primary-soft': theme.primarySoft,
    '--accent': theme.accent,
    '--accent-soft': theme.accentSoft,
    '--highlight': theme.highlight,
    '--surface': theme.surface,
    '--ink': theme.ink,
    '--muted': theme.muted,
    '--border': theme.border,
    '--font-heading': theme.fontHeading,
    '--font-body': theme.fontBody,
  }

  return (
    <div
      style={themeStyle}
      className="min-h-screen bg-[var(--surface)] font-body text-[var(--ink)] antialiased"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        Skip to content
      </a>

      <Header page={page} go={go} cfg={cfg} demo={demo} openStock={openStock} />

      <main id="main">
        {page === 'home' && (
          <Home cfg={cfg} demo={demo} go={go} openStock={openStock} />
        )}
        {page === 'products' && (
          <Products
            cfg={cfg}
            demo={demo}
            openStock={openStock}
            initialCategory={pageParams.category}
          />
        )}
        {page === 'brands' && <Brands cfg={cfg} openStock={openStock} />}
        {page === 'services' && (
          <Services cfg={cfg} demo={demo} openBooking={openBooking} />
        )}
        {page === 'about' && <About cfg={cfg} demo={demo} />}
        {page === 'visit' && (
          <Visit cfg={cfg} demo={demo} openBooking={openBooking} />
        )}
      </main>

      <Footer cfg={cfg} demo={demo} go={go} openPrivacy={() => setPrivacyOpen(true)} />

      {demo.addons.floatingActionBar && <FloatingBar cfg={cfg} />}

      <DemoPanel
        settings={settings}
        setSettings={applySettings}
        businessName={cfg.business.name}
      />

      <BookingModal state={stockState} onClose={closeModal} cfg={cfg} demo={demo} />

      <Modal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        title="Privacy Policy"
        wide
      >
        <div className="space-y-3 text-sm leading-relaxed text-stone-700">
          <p>
            {cfg.business.name} ({cfg.business.abn}) respects your privacy and complies with
            the Australian Privacy Principles under the <em>Privacy Act 1988</em> (Cth).
          </p>
          <ul className="space-y-2">
            {cfg.privacyPolicy.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-0.5 text-[var(--primary)]" aria-hidden="true">
                  ✓
                </span>{' '}
                {item}
              </li>
            ))}
          </ul>
          <p>
            Questions? Email{' '}
            <a
              className="font-semibold text-[var(--primary)] underline"
              href={`mailto:${cfg.business.email}`}
            >
              {cfg.business.email}
            </a>
            .
          </p>
        </div>
      </Modal>

      <style>{`
        .font-heading { font-family: var(--font-heading); }
        .font-body { font-family: var(--font-body); }
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
        }
      `}</style>
    </div>
  )
}
