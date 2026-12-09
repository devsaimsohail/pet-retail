import { useState } from 'react'
import { ArrowRight, CalendarDays, Clock, Mail, MapPin, PawPrint, Phone } from 'lucide-react'
import {
  Button,
  Container,
  Field,
  PageHeader,
  SectionHeading,
  SuccessCard,
  inputClass,
} from '../components/ui'
import OpeningHours from '../components/OpeningHours'
import { cx, formatLocation, makeRef } from '../lib/utils'

export default function Visit({ cfg, demo, openBooking }) {
  const shownLocations = demo.addons.multiLocation
    ? cfg.locations
    : cfg.locations.slice(0, 1)
  const [activeId, setActiveId] = useState(shownLocations[0].id)
  const location =
    shownLocations.find((loc) => loc.id === activeId) || shownLocations[0]
  const business = cfg.business
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name} ${location.street} ${location.suburb} ${location.state}`,
  )}`

  return (
    <>
      <PageHeader
        eyebrow="Visit us"
        title={
          demo.isHomeBased ? `Serving ${business.suburb} & surrounds` : 'Come say hello'
        }
        text={
          demo.isHomeBased
            ? `We're a home-based business in ${business.suburb}, ${business.state}. Exact pickup details are shared when you book. Service area: ${business.serviceRadius}.`
            : shownLocations.length > 1
              ? 'Two Inner West locations, plenty of free street parking and water bowls at the door.'
              : `${location.street}, ${location.suburb} — free street parking and water bowls at the door.`
        }
      />

      <section className="py-12 sm:py-16">
        <Container>
          {shownLocations.length > 1 && (
            <div
              role="tablist"
              aria-label="Choose a location"
              className="mb-6 grid gap-2 sm:flex"
            >
              {shownLocations.map((loc) => (
                <button
                  key={loc.id}
                  role="tab"
                  aria-selected={activeId === loc.id}
                  onClick={() => setActiveId(loc.id)}
                  className={cx(
                    'flex min-h-[56px] items-center gap-3 rounded-2xl px-5 text-left ring-1 transition',
                    activeId === loc.id
                      ? 'bg-[var(--primary)] text-white ring-[var(--primary)]'
                      : 'bg-white text-[var(--ink)] ring-[var(--border)] hover:ring-[var(--primary)]',
                  )}
                >
                  <MapPin
                    className={cx(
                      'h-5 w-5',
                      activeId === loc.id
                        ? 'text-[var(--highlight)]'
                        : 'text-[var(--accent)]',
                    )}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-bold">{loc.name}</span>
                    <span
                      className={cx(
                        'block text-xs',
                        activeId === loc.id ? 'text-white/75' : 'text-[var(--muted)]',
                      )}
                    >
                      {loc.suburb}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
            <div className="rounded-2xl border border-[var(--border)] bg-white p-6 sm:p-7">
              <h2 className="font-heading text-2xl font-semibold text-[var(--ink)]">
                {location.name}
              </h2>
              <p className="mt-3 flex gap-2.5 text-sm text-stone-700">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                {formatLocation(location, demo.isHomeBased, business.serviceRadius)}
              </p>
              <a
                href={`tel:${location.phoneIntl}`}
                className="mt-2 flex items-center gap-2.5 text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                <Phone className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />{' '}
                {location.phone}
              </a>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {location.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-medium text-[var(--primary)]"
                  >
                    {service}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-5">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--muted)]">
                  <Clock className="h-4 w-4" aria-hidden="true" /> Opening hours
                </h3>
                <OpeningHours hours={location.hours} />
              </div>

              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <Button onClick={() => openBooking(location.id)}>
                  <CalendarDays className="h-4 w-4" aria-hidden="true" /> Book at this location
                </Button>
                <a
                  href={`tel:${location.phoneIntl}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary)] hover:bg-[var(--primary-soft)]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call now
                </a>
              </div>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#E9EFE9]">
              <svg
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
                preserveAspectRatio="none"
                viewBox="0 0 400 300"
              >
                <path
                  d="M0 210 C80 190 140 240 220 220 S360 160 400 180 L400 300 L0 300Z"
                  fill="#CFE0EA"
                />
                <path d="M-10 90 L410 130" stroke="#fff" strokeWidth="14" />
                <path d="M120 -10 L170 310" stroke="#fff" strokeWidth="10" />
                <path d="M260 -10 L300 200" stroke="#fff" strokeWidth="8" />
                <path d="M0 160 L400 60" stroke="#fff" strokeWidth="6" />
              </svg>

              {demo.isHomeBased ? (
                <div className="absolute inset-0 grid place-items-center">
                  <div className="grid h-48 w-48 place-items-center rounded-full border-2 border-dashed border-[var(--primary)] bg-[var(--primary)]/10">
                    <span className="rounded-xl bg-white px-4 py-2.5 text-center text-sm shadow-lg">
                      <strong className="block text-[var(--ink)]">{location.suburb}</strong>
                      <span className="text-xs text-[var(--muted)]">Service area only</span>
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-full">
                    <div className="grid h-12 w-12 -rotate-45 place-items-center rounded-full rounded-bl-none bg-[var(--accent)] text-white shadow-xl">
                      <PawPrint className="h-5 w-5 rotate-45" aria-hidden="true" />
                    </div>
                  </div>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 left-4 right-4 flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-sm shadow-lg hover:bg-[var(--surface)] sm:left-auto"
                  >
                    <span>
                      <strong className="block text-[var(--ink)]">{location.street}</strong>
                      <span className="text-[var(--muted)]">
                        {location.suburb} {location.state} {location.postcode}
                      </span>
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[var(--accent)]">
                      Directions <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      <ContactSection cfg={cfg} locations={shownLocations} />
    </>
  )
}

function ContactSection({ cfg, locations }) {
  const initialForm = {
    name: '',
    email: '',
    phone: '',
    topic: 'Product question',
    location: locations[0].id,
    message: '',
    consent: false,
  }
  const [form, setForm] = useState(initialForm)
  const [reference, setReference] = useState(null)

  const update = (key) => (event) =>
    setForm((current) => ({
      ...current,
      [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value,
    }))

  return (
    <section className="border-t border-[var(--border)] bg-white py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading
            eyebrow="Enquiries"
            title="Send us a message"
            text="Special orders, bulk buys, grooming questions, rescue partnerships. We reply within one business day."
          />
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={`tel:${cfg.business.phoneIntl}`}
                className="flex items-center gap-3 font-semibold text-[var(--primary)] hover:underline"
              >
                <Phone className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />{' '}
                {cfg.business.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${cfg.business.email}`}
                className="flex items-center gap-3 font-semibold text-[var(--primary)] hover:underline"
              >
                <Mail className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />{' '}
                {cfg.business.email}
              </a>
            </li>
          </ul>
        </div>

        {reference ? (
          <SuccessCard
            title="Thanks, message received!"
            onReset={() => {
              setForm(initialForm)
              setReference(null)
            }}
          >
            Ref <strong>{reference}</strong>. We'll be in touch at {form.email} shortly.
          </SuccessCard>
        ) : (
          <form
            className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:grid-cols-2 sm:p-7"
            onSubmit={(event) => {
              event.preventDefault()
              setReference(makeRef())
            }}
          >
            <Field label="Name" id="e-name" required>
              <input
                id="e-name"
                className={inputClass}
                value={form.name}
                onChange={update('name')}
                required
                autoComplete="name"
              />
            </Field>
            <Field label="Email" id="e-email" required>
              <input
                id="e-email"
                type="email"
                className={inputClass}
                value={form.email}
                onChange={update('email')}
                required
                autoComplete="email"
              />
            </Field>
            <Field label="Phone" id="e-phone">
              <input
                id="e-phone"
                type="tel"
                className={inputClass}
                value={form.phone}
                onChange={update('phone')}
                autoComplete="tel"
              />
            </Field>
            <Field label="Topic" id="e-topic">
              <select
                id="e-topic"
                className={inputClass}
                value={form.topic}
                onChange={update('topic')}
              >
                <option>Product question</option>
                <option>Special order</option>
                <option>Grooming</option>
                <option>Daycare & boarding</option>
                <option>Gift vouchers</option>
                <option>Other</option>
              </select>
            </Field>
            {locations.length > 1 && (
              <div className="sm:col-span-2">
                <Field label="Nearest location" id="e-loc">
                  <select
                    id="e-loc"
                    className={inputClass}
                    value={form.location}
                    onChange={update('location')}
                  >
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            )}
            <div className="sm:col-span-2">
              <Field label="Message" id="e-msg" required>
                <textarea
                  id="e-msg"
                  rows={4}
                  className={cx(inputClass, 'min-h-[120px]')}
                  value={form.message}
                  onChange={update('message')}
                  required
                />
              </Field>
            </div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-stone-700 sm:col-span-2">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={update('consent')}
                required
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--primary)]"
              />
              I agree to be contacted about this enquiry.{' '}
              <span className="text-[var(--accent)]">*</span>
            </label>
            <Button type="submit" size="lg" className="sm:col-span-2">
              Send enquiry <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </form>
        )}
      </Container>
    </section>
  )
}
