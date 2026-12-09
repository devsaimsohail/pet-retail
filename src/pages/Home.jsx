import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Package,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react'
import { useState } from 'react'
import { Icon, InstagramIcon, cx } from '../lib/utils'
import { Button, Container, SectionHeading, Stars } from '../components/ui'
import { categoryImages } from '../config/images'

export default function Home({ cfg, demo, go, openStock }) {
  const { hero, welcomeOffer, business } = cfg
  const addons = demo.addons

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--primary)] text-white">
        <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
              <BadgeCheck className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />{' '}
              {hero.eyebrow}
            </p>
            <h1 className="font-heading text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {hero.subhead}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => openStock()}>
                <ShoppingBag className="h-5 w-5" aria-hidden="true" /> {hero.primaryCta}
              </Button>
              <Button size="lg" variant="light" onClick={() => go('services')}>
                {hero.secondaryCta} <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/85">
              <span className="flex items-center gap-2">
                <Stars n={5} />{' '}
                <strong className="text-white">{business.rating.value}</strong> from{' '}
                {business.rating.count} Google reviews
              </span>
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />
                Same-day before {cfg.delivery.sameDayCutoff}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-square rounded-[2.5rem] bg-[var(--primary-dark)] ring-1 ring-white/10">
              <div className="absolute inset-5 grid grid-cols-2 gap-3 sm:inset-6 sm:gap-4">
                {['Dog', 'Cat', 'Bird', 'Fish'].map((name) => (
                  <div
                    key={name}
                    className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-white/20"
                  >
                    <img
                      src={categoryImages[name]}
                      alt={`${name} supplies at ${business.name}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 text-[var(--ink)] shadow-xl sm:-left-8">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-800">
                <Package className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm leading-tight">
                <strong className="block">Ready in {cfg.delivery.clickCollectReady}</strong>
                <span className="text-[var(--muted)]">Click & Collect</span>
              </span>
            </div>

            {addons.welcomeOffer && (
              <div className="absolute -right-2 -top-4 rotate-6 rounded-2xl bg-[var(--accent)] px-4 py-3 text-white shadow-xl sm:-right-6">
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  <Gift className="h-4 w-4" aria-hidden="true" /> {welcomeOffer.badge}
                </p>
                <p className="text-[11px] text-white/90">{welcomeOffer.detail}</p>
              </div>
            )}
          </div>
        </Container>
      </section>

      {addons.welcomeOffer && (
        <div className="border-b border-[var(--border)] bg-[var(--accent-soft)]">
          <Container className="flex flex-col items-center justify-center gap-2 py-3 text-center text-sm text-[var(--ink)] sm:flex-row sm:gap-4">
            <span className="font-semibold">
              <Sparkles className="mr-1 inline h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {welcomeOffer.badge}: {welcomeOffer.detail}
            </span>
            <span className="rounded-full border border-dashed border-[var(--accent)] bg-white px-3 py-1 font-mono text-xs font-bold text-[var(--accent)]">
              Code: {welcomeOffer.code}
            </span>
          </Container>
        </div>
      )}

      {addons.whyShopLocal && (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow="Why shop local"
              title="Better advice. Faster pickup. A shop that knows your pet."
              center
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cfg.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[var(--border)] bg-white p-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Icon name={pillar.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{pillar.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {addons.featuredCategories && (
        <section className="border-y border-[var(--border)] bg-white py-16 sm:py-20">
          <Container>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Shop by pet"
                title="Featured categories"
                className="!mb-0"
              />
              <Button variant="outline" onClick={() => go('products')}>
                Browse all products <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
              {cfg.categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => go('products', { category: category.id })}
                  className="group flex flex-col items-start overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left transition hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-md"
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden bg-white">
                    <img
                      src={category.image}
                      alt={`${category.label} supplies`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex w-full flex-col p-4">
                    <span className="font-bold text-[var(--ink)]">{category.label}</span>
                    <span className="mt-1 text-xs text-[var(--muted)]">{category.blurb}</span>
                    <span className="mt-3 text-xs font-semibold text-[var(--accent)]">
                      {category.count}+ products →
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </Container>
        </section>
      )}

      {addons.brandsStrip && (
        <section className="py-12" aria-label="Brands stocked">
          <Container>
            <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
              Brands we stock & trust
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {cfg.brands.map((brand) => (
                <li key={brand.name}>
                  <button
                    onClick={() => go('brands')}
                    className="font-heading text-lg font-semibold text-stone-500 transition hover:text-[var(--primary)] sm:text-xl"
                  >
                    {brand.name}
                  </button>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {addons.googleReviews && <ReviewsSection cfg={cfg} />}
      {addons.instagramFeed && <InstagramSection cfg={cfg} />}
      {addons.faq && <FaqSection cfg={cfg} />}
    </>
  )
}


function ReviewsSection({ cfg }) {
  const reviews = cfg.reviews
  const [index, setIndex] = useState(0)
  const business = cfg.business

  return (
    <section className="bg-[var(--primary-soft)] py-16 sm:py-20">
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Google reviews"
            title="Loved by Inner West pets (and their people)"
            className="!mb-0"
          />
          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-[var(--border)]">
            <span className="font-heading text-3xl font-semibold text-[var(--ink)]">
              {business.rating.value}
            </span>
            <div>
              <Stars n={5} />
              <p className="text-xs text-[var(--muted)]">
                {business.rating.count} reviews on Google
              </p>
            </div>
          </div>
        </div>

        <div className="sm:hidden">
          <ReviewCard review={reviews[index]} />
          <div className="mt-4 flex items-center justify-between">
            <Button
              variant="light"
              size="sm"
              aria-label="Previous review"
              onClick={() => setIndex((current) => (current - 1 + reviews.length) % reviews.length)}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <div className="flex gap-1.5" aria-hidden="true">
              {reviews.map((_, dot) => (
                <span
                  key={dot}
                  className={cx(
                    'h-2 rounded-full transition-all',
                    dot === index ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-stone-300',
                  )}
                />
              ))}
            </div>
            <Button
              variant="light"
              size="sm"
              aria-label="Next review"
              onClick={() => setIndex((current) => (current + 1) % reviews.length)}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </Container>
    </section>
  )
}

function ReviewCard({ review }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-6">
      <div className="flex items-center justify-between">
        <Stars n={5} />
        <span className="text-xs text-[var(--muted)]">{review.when}</span>
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-stone-700">
        "{review.text}"
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-full bg-[var(--primary)] text-sm font-bold text-white"
          aria-hidden="true"
        >
          {review.name[0]}
        </span>
        <span className="text-sm">
          <strong className="block text-[var(--ink)]">{review.name}</strong>
          <span className="text-[var(--muted)]">Local Guide · {review.suburb}</span>
        </span>
      </figcaption>
    </figure>
  )
}

function InstagramSection({ cfg }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Instagram"
            title={`Follow ${cfg.social.instagramHandle}`}
            className="!mb-0"
          />
          <a
            href={cfg.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary)] hover:bg-[var(--primary-soft)]"
          >
            <InstagramIcon className="h-4 w-4" /> Follow us
          </a>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cfg.instagram.map((post, index) => (
            <li key={index}>
              <a
                href={cfg.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-2xl bg-[var(--surface)]"
                aria-label={`Instagram post: ${post.caption}`}
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-stone-950/0 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] font-semibold text-stone-800 backdrop-blur">
                  <Heart
                    className="h-3 w-3 fill-current text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  {post.likes}
                </span>
                <span className="absolute inset-x-0 bottom-0 p-3 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  {post.caption}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}


function FaqSection({ cfg }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="border-t border-[var(--border)] bg-white py-16 sm:py-20">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Good questions, quick answers"
          center
        />
        <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)]">
          {cfg.faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.q}>
                <h3>
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${index}`}
                    id={`faq-h-${index}`}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[var(--ink)] hover:bg-[var(--surface)]"
                  >
                    {faq.q}
                    <ChevronDown
                      className={cx(
                        'h-5 w-5 shrink-0 text-[var(--accent)] transition',
                        isOpen && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`faq-${index}`}
                  role="region"
                  aria-labelledby={`faq-h-${index}`}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-sm leading-relaxed text-[var(--muted)]"
                >
                  {faq.a}
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
