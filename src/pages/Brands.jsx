import { useState } from 'react'
import { Search, Tag } from 'lucide-react'
import { Button, Container, PageHeader } from '../components/ui'
import { cx } from '../lib/utils'

export default function Brands({ cfg, openStock }) {
  const groups = ['All', 'Nutrition', 'Accessories', 'Specialist']
  const [group, setGroup] = useState('All')
  const shown = cfg.brands.filter((brand) => group === 'All' || brand.group === group)

  return (
    <>
      <PageHeader
        eyebrow="Brands"
        title="Brands we stock & stand behind"
        text="Every brand on our shelves is vetted for ingredient quality, safety and value. Can't see yours? We special-order most within a week."
      />

      <section className="py-10 sm:py-14">
        <Container>
          <div
            className="mb-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter brands"
          >
            {groups.map((item) => (
              <button
                key={item}
                role="tab"
                aria-selected={group === item}
                onClick={() => setGroup(item)}
                className={cx(
                  'min-h-[44px] rounded-full px-4 text-sm font-semibold ring-1',
                  group === item
                    ? 'bg-[var(--primary)] text-white ring-[var(--primary)]'
                    : 'bg-white text-stone-700 ring-[var(--border)] hover:ring-[var(--primary)]',
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((brand) => (
              <li
                key={brand.name}
                className="flex flex-col rounded-2xl border border-[var(--border)] bg-white p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-14 min-w-[56px] place-items-center rounded-xl bg-[var(--surface)] px-3 font-heading text-xl font-semibold text-[var(--primary)] ring-1 ring-[var(--border)]">
                    {brand.name
                      .split(/\s|&/)
                      .filter(Boolean)
                      .map((word) => word[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                    {brand.group}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-[var(--ink)]">
                  {brand.name}
                </h3>
                <p className="mt-1 flex-1 text-sm text-[var(--muted)]">{brand.note}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {brand.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-xs font-medium text-[var(--primary)]"
                    >
                      <Tag className="h-3 w-3" aria-hidden="true" /> {tag}
                    </span>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-5 w-full"
                  onClick={() =>
                    openStock({ name: `${brand.name} (please advise range)`, stock: 'in' })
                  }
                >
                  <Search className="h-4 w-4" aria-hidden="true" /> Quick stock check
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
