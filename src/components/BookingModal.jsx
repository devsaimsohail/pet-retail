import { useEffect, useState } from 'react'
import { CalendarDays, ShoppingBag } from 'lucide-react'
import { formatLocation, makeRef } from '../lib/utils'
import { Button, Field, Modal, StockBadge, SuccessCard, inputClass } from './ui'

export default function BookingModal({ state, onClose, cfg, demo }) {
  const { open, product, locationId, mode, service: requestedService } = state
  const isBooking = mode === 'booking'

  const serviceOptions = [
    ...(demo.addons.catGrooming ? ['Cat Grooming'] : []),
    ...(demo.addons.daycareBoarding
      ? ['Daycare Meet-and-Greet', 'Overnight Boarding']
      : []),
    'Nutrition Consult (free)',
    'Aquarium Water Test (free)',
  ]
  const shownServiceOptions =
    requestedService && !serviceOptions.includes(requestedService)
      ? [requestedService, ...serviceOptions]
      : serviceOptions

  const [form, setForm] = useState({
    product: '',
    qty: 1,
    location: cfg.locations[0].id,
    name: '',
    phone: '',
    when: 'Today',
    service: serviceOptions[0] || 'Nutrition Consult (free)',
    notes: '',
  })
  const [reference, setReference] = useState(null)

  useEffect(() => {
    if (!open) return
    setForm({
      product: product?.name || '',
      qty: 1,
      location: locationId || cfg.locations[0].id,
      name: '',
      phone: '',
      when: 'Today',
      service: requestedService || serviceOptions[0] || 'Nutrition Consult (free)',
      notes: '',
    })
    setReference(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, product, locationId, requestedService, cfg.locations])

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }))

  const shownLocations = demo.addons.multiLocation ? cfg.locations : cfg.locations.slice(0, 1)
  const selectedLocation =
    cfg.locations.find((loc) => loc.id === form.location) || cfg.locations[0]

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isBooking ? 'Book a service' : 'Check availability / Click & Collect'}
    >
      {reference ? (
        <SuccessCard
          title={isBooking ? 'Booking request sent' : 'Reserved for collection'}
        >
          <p>
            Ref <strong>{reference}</strong>. We'll text <strong>{form.phone}</strong>{' '}
            {isBooking
              ? 'to confirm your time'
              : `when it's packed (usually within ${cfg.delivery.clickCollectReady})`}.
          </p>
          <p className="mt-1">
            {selectedLocation.name} ·{' '}
            {formatLocation(selectedLocation, demo.isHomeBased, cfg.business.serviceRadius)}
          </p>
        </SuccessCard>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setReference(makeRef())
          }}
          className="grid gap-4"
        >
          {isBooking ? (
            <Field label="Service" id="m-service" required>
              <select
                id="m-service"
                className={inputClass}
                value={form.service}
                onChange={update('service')}
              >
                {shownServiceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </Field>
          ) : (
            <div className="grid grid-cols-[1fr_88px] gap-3">
              <Field label="Product" id="m-product" required>
                <input
                  id="m-product"
                  className={inputClass}
                  value={form.product}
                  onChange={update('product')}
                  required
                  placeholder="e.g. Ziwi Peak Beef 1kg"
                />
              </Field>
              <Field label="Qty" id="m-qty" required>
                <input
                  id="m-qty"
                  type="number"
                  min="1"
                  max="20"
                  className={inputClass}
                  value={form.qty}
                  onChange={update('qty')}
                  required
                />
              </Field>
            </div>
          )}

          {product && !isBooking && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[var(--surface)] p-3 text-sm">
              <StockBadge status={product.stock} />
              <span className="text-[var(--muted)]">
                {product.stock === 'low'
                  ? 'Only a few left. Reserve now to hold one.'
                  : `Ready to collect in ${cfg.delivery.clickCollectReady}.`}
              </span>
            </div>
          )}

          <Field label={isBooking ? 'Location' : 'Collect from'} id="m-loc" required>
            <select
              id="m-loc"
              className={inputClass}
              value={form.location}
              onChange={update('location')}
            >
              {shownLocations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name} ({demo.isHomeBased ? loc.suburb : `${loc.street}, ${loc.suburb}`})
                </option>
              ))}
            </select>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name" id="m-name" required>
              <input
                id="m-name"
                className={inputClass}
                value={form.name}
                onChange={update('name')}
                required
                autoComplete="name"
              />
            </Field>
            <Field label="Mobile" id="m-phone" required>
              <input
                id="m-phone"
                type="tel"
                className={inputClass}
                value={form.phone}
                onChange={update('phone')}
                required
                autoComplete="tel"
                placeholder="04xx xxx xxx"
              />
            </Field>
          </div>

          <Field label={isBooking ? 'Preferred day' : 'Pickup'} id="m-when">
            <select
              id="m-when"
              className={inputClass}
              value={form.when}
              onChange={update('when')}
            >
              <option>Today</option>
              <option>Tomorrow</option>
              <option>This weekend</option>
              <option>Next week</option>
            </select>
          </Field>

          <Button type="submit" size="lg" className="w-full">
            {isBooking ? (
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            )}
            {isBooking ? 'Request booking' : 'Reserve for Click & Collect'}
          </Button>
          <p className="text-center text-xs text-[var(--muted)]">
            No payment now. Pay in store on pickup. We'll confirm by SMS.
          </p>
        </form>
      )}
    </Modal>
  )
}
