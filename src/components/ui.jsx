import { useEffect, useRef } from 'react'
import { CircleCheck, Star, X } from 'lucide-react'
import { cx, stockMeta } from '../lib/utils'

export function Container({ className, children }) {
  return (
    <div className={cx('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  )
}

const buttonVariants = {
  primary: 'bg-[var(--accent)] text-white hover:brightness-110 shadow-sm',
  dark: 'bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)]',
  outline:
    'border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary-soft)]',
  ghost: 'text-[var(--primary)] hover:bg-[var(--primary-soft)]',
  light:
    'bg-white text-[var(--primary)] hover:bg-[var(--surface)] border border-[var(--border)]',
}

const buttonSizes = {
  sm: 'min-h-[40px] px-3.5 text-sm',
  md: 'min-h-[44px] px-5 text-sm',
  lg: 'min-h-[52px] px-6 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-50',
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function SectionHeading({ eyebrow, title, text, center, className }) {
  return (
    <div className={cx('mb-8 sm:mb-10', center && 'mx-auto max-w-2xl text-center', className)}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
        {title}
      </h2>
      {text && (
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{text}</p>
      )}
    </div>
  )
}

export function Stars({ n = 5, className = 'h-4 w-4' }) {
  return (
    <div className="flex" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cx(
            className,
            i < n ? 'fill-[var(--highlight)] text-[var(--highlight)]' : 'text-stone-300',
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export function StockBadge({ status }) {
  const meta = stockMeta[status] || stockMeta.in
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
        meta.cls,
      )}
    >
      <span className={cx('h-1.5 w-1.5 rounded-full', meta.dot)} aria-hidden="true" />
      {meta.label}
    </span>
  )
}

export function Field({ label, id, required, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[var(--ink)]">
        {label}{' '}
        {required && (
          <span className="text-[var(--accent)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-[var(--muted)]">{hint}</p>}
    </div>
  )
}

export const inputClass =
  'w-full min-h-[44px] rounded-xl border border-[var(--border)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-stone-400 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-soft)]'

export function SuccessCard({ title, children, onReset }) {
  return (
    <div
      className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center"
      role="status"
    >
      <CircleCheck className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
      <h3 className="mt-3 font-heading text-xl font-semibold text-emerald-900">{title}</h3>
      <div className="mt-2 text-sm text-emerald-900/80">{children}</div>
      {onReset && (
        <Button variant="light" size="sm" className="mt-4" onClick={onReset}>
          Send another
        </Button>
      )}
    </div>
  )
}

export function Modal({ open, onClose, title, children, wide }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const onKey = (event) => event.key === 'Escape' && onClose()
    const panel = panelRef.current
    panel?.addEventListener('keydown', onKey)
    const focusTimer = setTimeout(
      () => panel?.querySelector('input,select,textarea,button')?.focus(),
      30,
    )
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(focusTimer)
      panel?.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className={cx(
          'relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7',
          wide ? 'sm:max-w-2xl' : 'sm:max-w-lg',
        )}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="font-heading text-2xl font-semibold text-[var(--ink)]">{title}</h2>
          <button
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-stone-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

// Accessible switch used by the configurator.
export function Toggle({ id, label, checked, onChange, dark = false }) {
  return (
    <label
      htmlFor={id}
      className={cx(
        'flex min-h-[40px] cursor-pointer items-center justify-between gap-3 rounded-lg px-2',
        dark ? 'hover:bg-white/5' : 'hover:bg-stone-50',
      )}
    >
      <span className={cx('text-sm', dark ? 'text-stone-200' : 'text-stone-700')}>
        {label}
      </span>
      <span className="relative inline-flex">
        <input
          id={id}
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span
          className={cx(
            'h-6 w-11 rounded-full transition peer-focus-visible:ring-2',
            dark
              ? 'bg-stone-600 peer-checked:bg-[var(--highlight)] peer-focus-visible:ring-white'
              : 'bg-stone-300 peer-checked:bg-[var(--primary)] peer-focus-visible:ring-[var(--primary)]',
          )}
        />
        <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
      </span>
    </label>
  )
}

export function PageHeader({ eyebrow, title, text, children }) {
  return (
    <section className="border-b border-[var(--border)] bg-white">
      <Container className="py-12 sm:py-16">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
          {eyebrow}
        </p>
        <h1 className="font-heading text-4xl font-semibold leading-tight text-[var(--ink)] sm:text-5xl">
          {title}
        </h1>
        {text && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {text}
          </p>
        )}
        {children}
      </Container>
    </section>
  )
}
