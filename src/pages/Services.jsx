import { useState } from 'react'
import {
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  Gift,
  Info,
  ShieldCheck,
} from 'lucide-react'
import {
  Button,
  Container,
  Field,
  PageHeader,
  SectionHeading,
  StockBadge,
  SuccessCard,
  inputClass,
} from '../components/ui'
import { Icon, cx, formatPrice, makeRef } from '../lib/utils'

export default function Services({ cfg, demo, openBooking }) {
  const addons = demo.addons
  const quickLinks = [
    addons.catGrooming && { id: 'grooming', label: 'Cat Grooming' },
    addons.selfServeDogWash && { id: 'dogwash', label: 'Dog Wash' },
    addons.daycareBoarding && { id: 'daycare', label: 'Daycare & Boarding' },
    addons.specialistCorner && { id: 'specialist', label: 'Specialist Corner' },
  ].filter(Boolean)

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Grooming, washing, daycare & expert help"
        text="Book online or just pop in. Every service is run by trained, pet-loving locals."
      >
        {quickLinks.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {quickLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="min-h-[44px] rounded-full bg-[var(--primary-soft)] px-4 text-sm font-semibold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </PageHeader>

      {!quickLinks.length && (
        <Container className="py-16 text-center text-[var(--muted)]">
          <Info className="mx-auto mb-2 h-6 w-6" aria-hidden="true" /> No service add-ons enabled
          for this lead. Turn them on in Demo Controls.
        </Container>
      )}

      {addons.catGrooming && <CatGrooming cfg={cfg} demo={demo} openBooking={openBooking} />}
      {addons.selfServeDogWash && <DogWash cfg={cfg} />}
      {addons.daycareBoarding && <Daycare cfg={cfg} demo={demo} />}
      {addons.specialistCorner && <SpecialistCorner cfg={cfg} />}
    </>
  )
}

function CatGrooming({ cfg, demo, openBooking }) {
  const grooming = cfg.catGrooming
  return (
    <section id="grooming" className="scroll-mt-28 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Cat grooming"
            title="Fear-free cat grooming"
            text={grooming.note}
            className="!mb-0 max-w-2xl"
          />
          {demo.addons.welcomeOffer && (
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white lg:self-auto">
              <Gift className="h-4 w-4" aria-hidden="true" /> {cfg.welcomeOffer.badge}
            </span>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {grooming.tiers.map((tier) => (
            <div
              key={tier.name}
              className={cx(
                'relative flex flex-col rounded-2xl border bg-white p-6',
                tier.popular
                  ? 'border-[var(--primary)] ring-2 ring-[var(--primary)]'
                  : 'border-[var(--border)]',
              )}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-bold text-white">
                  Most booked
                </span>
              )}
              <h3 className="text-lg font-bold text-[var(--ink)]">{tier.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--muted)]">
                <Clock className="h-4 w-4" aria-hidden="true" /> {tier.duration}
              </p>
              <p className="mt-4 font-heading text-4xl font-semibold text-[var(--ink)]">
                {formatPrice(tier.price)}
                <span className="ml-1 font-body text-sm font-normal text-[var(--muted)]">
                  from
                </span>
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-stone-700">
                {tier.inclusions.map((inclusion) => (
                  <li key={inclusion} className="flex gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                      aria-hidden="true"
                    />{' '}
                    {inclusion}
                  </li>
                ))}
              </ul>
              <Button
                variant={tier.popular ? 'primary' : 'outline'}
                className="mt-6 w-full"
                onClick={() => openBooking({ service: `Cat Grooming — ${tier.name}` })}
              >
                Book {tier.name}
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

function DogWash({ cfg }) {
  const wash = cfg.dogWash
  return (
    <section
      id="dogwash"
      className="scroll-mt-28 border-y border-[var(--border)] bg-white py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Self-serve dog wash"
          title="Muddy dog? Walk in, wash, walk out."
          text="No booking, no mess at home. Everything you need is at the tub."
        />
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <ol className="grid gap-4 sm:grid-cols-2">
            {wash.steps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <span
                  className="absolute right-5 top-5 font-heading text-4xl font-semibold text-stone-300"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--primary)] text-[var(--highlight)]">
                  <Icon name={step.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-3xl bg-[var(--primary)] p-7 text-white">
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--highlight)]">
              Transparent pricing
            </p>
            <p className="mt-3 font-heading text-6xl font-semibold">
              {formatPrice(wash.price)}
              <span className="ml-2 font-body text-base font-normal text-white/80">
                per wash
              </span>
            </p>
            <p className="mt-1 text-sm text-white/80">
              {wash.duration} · any size dog · no hidden extras
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {wash.included.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CircleCheck
                    className="h-5 w-5 shrink-0 text-[var(--highlight)]"
                    aria-hidden="true"
                  />{' '}
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl bg-white/10 p-3 text-xs text-white/90">
              Wash card: buy 5 washes, get the 6th free.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Daycare({ cfg, demo }) {
  const daycare = cfg.daycare
  const location =
    cfg.locations.find((loc) => loc.id === daycare.location) || cfg.locations[0]
  const initialForm = {
    owner: '',
    phone: '',
    email: '',
    pet: '',
    breed: '',
    age: '',
    date: '',
    time: 'Morning (8–11am)',
    vax: false,
    notes: '',
  }
  const [form, setForm] = useState(initialForm)
  const [reference, setReference] = useState(null)

  const update = (key) => (event) =>
    setForm((current) => ({
      ...current,
      [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value,
    }))

  const minDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10)

  return (
    <section id="daycare" className="scroll-mt-28 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Daycare & boarding"
          title="A safe, social day out for your dog"
          text={`Run from ${location.name} (${
            demo.isHomeBased ? location.suburb : `${location.street}, ${location.suburb}`
          }). Small supervised groups, rest breaks and photo updates.`}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {daycare.rates.map((rate) => (
            <div
              key={rate.name}
              className={cx(
                'rounded-2xl border bg-white p-6',
                rate.popular
                  ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]'
                  : 'border-[var(--border)]',
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[var(--ink)]">{rate.name}</h3>
                {rate.popular && (
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-3 font-heading text-4xl font-semibold text-[var(--ink)]">
                {formatPrice(rate.price)}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">{rate.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
              <ShieldCheck className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />{' '}
              Mandatory entry requirements
            </h3>
            <ul className="mt-4 space-y-3">
              {daycare.rules.map((rule) => (
                <li key={rule} className="flex gap-3 text-sm text-stone-700">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[var(--primary)] text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-[var(--accent-soft)] p-3 text-xs text-[var(--ink)]">
              Please bring your vaccination certificate to your Meet-and-Greet. We can't
              accept dogs without current records.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--ink)]">
              <CalendarDays className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" /> Book
              a free Meet-and-Greet
            </h3>

            {reference ? (
              <div className="mt-4">
                <SuccessCard
                  title={`See you soon, ${form.pet || 'pup'}!`}
                  onReset={() => {
                    setForm(initialForm)
                    setReference(null)
                  }}
                >
                  Ref <strong>{reference}</strong>. We'll call {form.phone} within one business
                  day to confirm {form.date} ({form.time}).
                </SuccessCard>
              </div>
            ) : (
              <form
                className="mt-4 grid gap-4 sm:grid-cols-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  setReference(makeRef())
                }}
              >
                <Field label="Your name" id="d-owner" required>
                  <input
                    id="d-owner"
                    className={inputClass}
                    value={form.owner}
                    onChange={update('owner')}
                    required
                    autoComplete="name"
                  />
                </Field>
                <Field label="Mobile" id="d-phone" required>
                  <input
                    id="d-phone"
                    type="tel"
                    className={inputClass}
                    value={form.phone}
                    onChange={update('phone')}
                    required
                    autoComplete="tel"
                  />
                </Field>
                <Field label="Dog's name" id="d-pet" required>
                  <input
                    id="d-pet"
                    className={inputClass}
                    value={form.pet}
                    onChange={update('pet')}
                    required
                  />
                </Field>
                <Field label="Breed" id="d-breed">
                  <input
                    id="d-breed"
                    className={inputClass}
                    value={form.breed}
                    onChange={update('breed')}
                    placeholder="e.g. Cavoodle"
                  />
                </Field>
                <Field label="Preferred date" id="d-date" required>
                  <input
                    id="d-date"
                    type="date"
                    min={minDate}
                    className={inputClass}
                    value={form.date}
                    onChange={update('date')}
                    required
                  />
                </Field>
                <Field label="Time" id="d-time">
                  <select
                    id="d-time"
                    className={inputClass}
                    value={form.time}
                    onChange={update('time')}
                  >
                    <option>Morning (8–11am)</option>
                    <option>Midday (11am–2pm)</option>
                    <option>Afternoon (2–5pm)</option>
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl bg-[var(--surface)] p-3 text-sm text-stone-700">
                    <input
                      type="checkbox"
                      checked={form.vax}
                      onChange={update('vax')}
                      required
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--primary)]"
                    />
                    <span>
                      My dog meets all entry requirements, including a current C5 vaccination.{' '}
                      <span className="text-[var(--accent)]">*</span>
                    </span>
                  </label>
                </div>
                <Button type="submit" size="lg" className="sm:col-span-2">
                  Request Meet-and-Greet
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

function SpecialistCorner({ cfg }) {
  const corners = cfg.specialist.corners
  const [activeId, setActiveId] = useState(corners[0].id)
  const active = corners.find((corner) => corner.id === activeId)

  return (
    <section
      id="specialist"
      className="scroll-mt-28 border-t border-[var(--border)] bg-[var(--primary-soft)] py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Specialist shop corner"
          title="Aquarium, bird & reptile experts in-house"
          text="Care guides from our specialists plus a live board of what's on the shelf today."
        />

        <div
          role="tablist"
          aria-label="Specialist corners"
          className="mb-6 flex flex-wrap gap-2"
        >
          {corners.map((corner) => (
            <button
              key={corner.id}
              role="tab"
              id={`tab-${corner.id}`}
              aria-selected={activeId === corner.id}
              aria-controls={`panel-${corner.id}`}
              onClick={() => setActiveId(corner.id)}
              className={cx(
                'inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1',
                activeId === corner.id
                  ? 'bg-[var(--primary)] text-white ring-[var(--primary)]'
                  : 'bg-white text-stone-700 ring-[var(--border)]',
              )}
            >
              <Icon name={corner.icon} className="h-4 w-4" /> {corner.label}
            </button>
          ))}
        </div>

        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-2xl bg-white p-6 ring-1 ring-[var(--border)]">
            <h3 className="text-lg font-bold text-[var(--ink)]">{active.label} care guide</h3>
            <ol className="mt-4 space-y-4">
              {active.guide.map((tip, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-stone-700">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                    {index + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ol>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-[var(--border)]">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
              <h3 className="text-lg font-bold text-[var(--ink)]">What's in stock</h3>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Live board
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] text-sm">
                <thead className="bg-[var(--surface)] text-left text-xs uppercase tracking-wider text-[var(--muted)]">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Item
                    </th>
                    <th scope="col" className="px-3 py-3 font-semibold">
                      Qty
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {active.stock.map((row) => (
                    <tr key={row.item}>
                      <td className="px-6 py-3.5">
                        <span className="font-semibold text-[var(--ink)]">{row.item}</span>
                        <span className="block text-xs text-[var(--muted)]">
                          Updated {row.updated}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 font-mono font-semibold">{row.qty}</td>
                      <td className="px-6 py-3.5">
                        <StockBadge status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
