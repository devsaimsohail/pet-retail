import { useState } from 'react'
import { Gift, Mail, PawPrint, Store } from 'lucide-react'
import {
  Button,
  Container,
  Field,
  PageHeader,
  SectionHeading,
  SuccessCard,
  inputClass,
} from '../components/ui'
import { Icon, cx, makeRef } from '../lib/utils'

export default function About({ cfg, demo }) {
  const about = cfg.about
  return (
    <>
      <PageHeader eyebrow="About us" title={`The story of ${cfg.business.name}`} />

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-stone-700 sm:text-lg">
            {about.story.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="grid gap-3 self-start">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
              <img
                src={about.image}
                alt={`A dog and cat looked after by ${cfg.business.name}`}
                className="aspect-[2/1] w-full object-cover"
              />
            </div>
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline gap-4 rounded-2xl border border-[var(--border)] bg-white p-5"
              >
                <span className="font-heading text-4xl font-semibold text-[var(--primary)]">
                  {stat.value}
                </span>
                <span className="text-sm font-medium text-[var(--muted)]">{stat.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {demo.addons.teamHighlights && (
        <section className="border-y border-[var(--border)] bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow="Meet the team"
              title="Groomers, nutrition nerds & fish whisperers"
            />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {about.team.map((member) => (
                <li
                  key={member.name}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-14 w-14 place-items-center rounded-full bg-[var(--primary)] font-heading text-xl font-semibold text-white"
                      aria-hidden="true"
                    >
                      {member.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[var(--accent)] ring-1 ring-[var(--border)]">
                      <Icon name={member.icon} className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">{member.name}</h3>
                  <p className="text-sm font-semibold text-[var(--accent)]">{member.role}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{member.bio}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {demo.addons.giftVouchers && <GiftVouchers cfg={cfg} />}
    </>
  )
}

function GiftVouchers({ cfg }) {
  const vouchers = cfg.vouchers
  const [amount, setAmount] = useState(vouchers.amounts[1])
  const [deliveryType, setDeliveryType] = useState('Digital (email)')
  const [to, setTo] = useState('')
  const [from, setFrom] = useState('')
  const [reference, setReference] = useState(null)

  return (
    <section className="py-16 sm:py-20" id="vouchers">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Gift vouchers"
            title="The gift every pet parent actually wants"
            text={vouchers.validity}
          />
          {reference ? (
            <SuccessCard title="Voucher request received" onReset={() => setReference(null)}>
              Ref <strong>{reference}</strong>.{' '}
              {deliveryType.startsWith('Digital')
                ? "We'll email a payment link, then the voucher."
                : 'Your voucher will be ready to pay & collect at the counter.'}
            </SuccessCard>
          ) : (
            <form
              className="grid gap-5"
              onSubmit={(event) => {
                event.preventDefault()
                setReference(makeRef())
              }}
            >
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-[var(--ink)]">Amount</legend>
                <div className="grid grid-cols-3 gap-3">
                  {vouchers.amounts.map((value) => (
                    <label
                      key={value}
                      className={cx(
                        'flex min-h-[56px] cursor-pointer items-center justify-center rounded-xl text-lg font-bold ring-2 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent)]',
                        amount === value
                          ? 'bg-[var(--primary)] text-white ring-[var(--primary)]'
                          : 'bg-white text-[var(--ink)] ring-[var(--border)] hover:ring-[var(--primary)]',
                      )}
                    >
                      <input
                        type="radio"
                        name="amt"
                        value={value}
                        checked={amount === value}
                        onChange={() => setAmount(value)}
                        className="sr-only"
                      />
                      ${value}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-[var(--ink)]">
                  Delivery
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  {['Digital (email)', 'In-store card'].map((option) => (
                    <label
                      key={option}
                      className={cx(
                        'flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold ring-2 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent)]',
                        deliveryType === option
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-[var(--accent)]'
                          : 'bg-white text-stone-700 ring-[var(--border)]',
                      )}
                    >
                      <input
                        type="radio"
                        name="vtype"
                        checked={deliveryType === option}
                        onChange={() => setDeliveryType(option)}
                        className="sr-only"
                      />
                      {option.startsWith('Digital') ? (
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Store className="h-4 w-4" aria-hidden="true" />
                      )}
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="To" id="v-to" required>
                  <input
                    id="v-to"
                    className={inputClass}
                    value={to}
                    onChange={(event) => setTo(event.target.value)}
                    required
                    placeholder="Recipient name"
                  />
                </Field>
                <Field label="From" id="v-from" required>
                  <input
                    id="v-from"
                    className={inputClass}
                    value={from}
                    onChange={(event) => setFrom(event.target.value)}
                    required
                    placeholder="Your name"
                  />
                </Field>
              </div>

              <Button type="submit" size="lg">
                <Gift className="h-5 w-5" aria-hidden="true" /> Get ${amount} voucher
              </Button>
            </form>
          )}
        </div>

        <div
          className="relative mx-auto w-full max-w-md"
          aria-label="Voucher preview"
          role="img"
        >
          <div className="relative aspect-[1.6/1] overflow-hidden rounded-3xl bg-[var(--primary)] p-6 text-white shadow-2xl sm:p-8">
            <div
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--primary-dark)]"
              aria-hidden="true"
            />
            <PawPrint
              className="absolute bottom-4 right-6 h-24 w-24 text-white/10"
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg font-semibold">{cfg.business.name}</span>
                <span className="rounded-full bg-[var(--highlight)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--ink)]">
                  {deliveryType.startsWith('Digital') ? 'e-Gift' : 'Gift card'}
                </span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/70">Gift voucher</p>
                <p className="font-heading text-6xl font-semibold">${amount}</p>
              </div>
              <div className="flex items-end justify-between text-sm">
                <span>
                  <span className="block text-white/60">To</span>
                  <strong>{to || 'Lucky pet parent'}</strong>
                </span>
                <span className="text-right">
                  <span className="block text-white/60">From</span>
                  <strong>{from || 'You'}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
