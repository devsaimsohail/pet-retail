import { useEffect } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Bath,
  Bird,
  Bone,
  CalendarDays,
  Cat,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock,
  Dog,
  Droplets,
  Fish,
  Gift,
  Heart,
  HeartHandshake,
  Info,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Package,
  PawPrint,
  Phone,
  Rabbit,
  Scissors,
  Search,
  ShieldCheck,
  ShowerHead,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Store,
  Tag,
  Truck,
  Turtle,
  Wind,
  X,
} from 'lucide-react'

export const cx = (...classes) => classes.filter(Boolean).join(' ')

export const formatPrice = (value) =>
  `$${Number(value).toFixed(value % 1 ? 2 : 0)}`

export const formatTime = (time) => {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  const hour = h % 12 || 12
  return m ? `${hour}:${String(m).padStart(2, '0')}${suffix}` : `${hour}${suffix}`
}

export const todayName = () =>
  new Date().toLocaleDateString('en-AU', { weekday: 'long' })

export const makeRef = () =>
  'HP-' + Math.random().toString(36).slice(2, 7).toUpperCase()

export const formatLocation = (loc, isHomeBased, serviceRadius) =>
  isHomeBased
    ? `${loc.suburb}, ${loc.state} · ${serviceRadius}`
    : `${loc.street}, ${loc.suburb} ${loc.state} ${loc.postcode}`

export const stockMeta = {
  in: {
    label: 'In Stock',
    cls: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    dot: 'bg-emerald-600',
  },
  low: {
    label: 'Low Stock',
    cls: 'bg-amber-50 text-amber-900 ring-amber-300',
    dot: 'bg-amber-500',
  },
  cc: {
    label: 'Pickup ready',
    cls: 'bg-sky-50 text-sky-900 ring-sky-200',
    dot: 'bg-sky-600',
  },
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'brands', label: 'Brands' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'visit', label: 'Visit Us' },
]

const iconRegistry = {
  HeartHandshake,
  Truck,
  Leaf,
  Store,
  Dog,
  Cat,
  Bird,
  Fish,
  Rabbit,
  Turtle,
  PawPrint,
  Bone,
  Droplets,
  Sparkles,
  Scissors,
  ShowerHead,
  Bath,
  Wind,
}

// Icon used by content config (e.g. { icon: 'Dog' }). Falls back to PawPrint.
export function Icon({ name, ...props }) {
  const Comp = iconRegistry[name] || PawPrint
  return <Comp aria-hidden="true" {...props} />
}

export function InstagramIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function FacebookIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3.5h2V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
    </svg>
  )
}

export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.8 9.8 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.02-5.1-2.88-6.96A9.78 9.78 0 0 0 12.04 2Zm0 1.8c2.15 0 4.17.84 5.69 2.36a8 8 0 0 1 2.36 5.68c0 4.44-3.61 8.04-8.05 8.04a8.2 8.2 0 0 1-4.16-1.14l-.3-.18-3.18.83.85-3.1-.2-.31a8.04 8.04 0 0 1-1.24-4.3c0-4.44 3.6-8.04 8.03-8.04Zm-2.1 3.9c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.38 0 1.4 1.02 2.76 1.16 2.95.15.19 1.98 3.17 4.83 4.32 2.36.94 2.84.75 3.36.7.51-.05 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.11-.26-.18-.55-.32-.29-.15-1.72-.85-1.99-.94-.26-.1-.46-.15-.65.14-.2.29-.75.94-.92 1.13-.17.19-.34.21-.63.07-.29-.14-1.22-.45-2.33-1.44-.86-.77-1.44-1.71-1.6-2-.17-.29-.02-.45.12-.6.13-.13.29-.34.44-.5.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.15-.65-1.57-.89-2.15-.23-.56-.47-.48-.65-.49h-.55Z" />
    </svg>
  )
}

// Updates document title/meta and injects LocalBusiness JSON-LD.
export function useSeo(page, cfg, isHomeBased) {
  useEffect(() => {
    const { business: b, seo, locations: locs } = cfg
    document.title = `${seo.pageTitles[page] || ''} | ${seo.titleSuffix}`

    const setMeta = (name, content) => {
      let el = document.head.querySelector(`meta[name="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }
    setMeta('description', seo.description)
    setMeta('robots', seo.robots)

    const shortDay = {
      Monday: 'Mo',
      Tuesday: 'Tu',
      Wednesday: 'We',
      Thursday: 'Th',
      Friday: 'Fr',
      Saturday: 'Sa',
      Sunday: 'Su',
    }
    const address = (loc) => ({
      '@type': 'PostalAddress',
      ...(isHomeBased ? {} : { streetAddress: loc.street }),
      addressLocality: loc.suburb,
      addressRegion: loc.state,
      postalCode: loc.postcode,
      addressCountry: b.country,
    })
    const hoursSpec = (loc) =>
      loc.hours.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${h.day}`,
        opens: h.open,
        closes: h.close,
      }))
    const main = locs[0]
    const data = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      additionalType: 'https://schema.org/PetStore',
      '@id': `${b.url}/#business`,
      name: b.name,
      description: b.description,
      url: b.url,
      telephone: b.phoneIntl,
      email: b.email,
      priceRange: b.priceRange,
      foundingDate: String(b.foundedYear),
      address: address(main),
      ...(isHomeBased
        ? { areaServed: b.serviceRadius }
        : {
            geo: {
              '@type': 'GeoCoordinates',
              latitude: main.geo.lat,
              longitude: main.geo.lng,
            },
          }),
      openingHoursSpecification: hoursSpec(main),
      openingHours: main.hours.map((h) => `${shortDay[h.day]} ${h.open}-${h.close}`),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: b.rating.value,
        reviewCount: b.rating.count,
      },
      sameAs: [cfg.social.instagram, cfg.social.facebook],
      department: locs.slice(1).map((loc) => ({
        '@type': 'LocalBusiness',
        name: `${b.name} ${loc.name}`,
        telephone: loc.phoneIntl,
        address: address(loc),
        openingHoursSpecification: hoursSpec(loc),
      })),
    }
    let script = document.getElementById('ld-localbusiness')
    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'ld-localbusiness'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(data)
  }, [page, cfg, isHomeBased])
}
