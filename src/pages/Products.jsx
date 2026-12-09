import { useEffect, useMemo, useState } from 'react'
import { Search, ShoppingBag } from 'lucide-react'
import {
  Button,
  Container,
  PageHeader,
  StockBadge,
  inputClass,
} from '../components/ui'
import DeliveryBanner from '../components/DeliveryBanner'
import { Icon, cx, formatPrice } from '../lib/utils'

export default function Products({ cfg, demo, openStock, initialCategory }) {
  const categories = ['All', ...cfg.categories.map((category) => category.id)]
  const [category, setCategory] = useState(initialCategory || 'All')
  const [query, setQuery] = useState('')
  const [stock, setStock] = useState('any')

  useEffect(() => {
    if (initialCategory) setCategory(initialCategory)
  }, [initialCategory])

  const filtered = useMemo(
    () =>
      cfg.products.filter(
        (product) =>
          (category === 'All' || product.category === category) &&
          (stock === 'any' || product.stock === stock) &&
          (!query ||
            `${product.name} ${product.brand}`.toLowerCase().includes(query.toLowerCase())),
      ),
    [cfg.products, category, query, stock],
  )

  return (
    <>
      {demo.addons.deliveryBanner && <DeliveryBanner cfg={cfg} />}
      <PageHeader
        eyebrow="Shop"
        title="Products in store now"
        text="Live stock across our shelves. Reserve anything for Click & Collect, ready in 2 hours, or ask us to check another size."
      />

      <section className="py-10 sm:py-14">
        <Container>
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter by category"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {categories.map((item) => (
                <button
                  key={item}
                  role="tab"
                  aria-selected={category === item}
                  onClick={() => setCategory(item)}
                  className={cx(
                    'min-h-[44px] shrink-0 rounded-full px-4 text-sm font-semibold ring-1 transition',
                    category === item
                      ? 'bg-[var(--primary)] text-white ring-[var(--primary)]'
                      : 'bg-white text-stone-700 ring-[var(--border)] hover:ring-[var(--primary)]',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <label className="relative flex-1 lg:w-64">
                <span className="sr-only">Search products</span>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search brand or product"
                  className={cx(inputClass, 'pl-9')}
                />
              </label>
              <label>
                <span className="sr-only">Stock status</span>
                <select
                  value={stock}
                  onChange={(event) => setStock(event.target.value)}
                  className={inputClass}
                >
                  <option value="any">Any stock</option>
                  <option value="in">In Stock</option>
                  <option value="low">Low Stock</option>
                  <option value="cc">Click & Collect Ready</option>
                </select>
              </label>
            </div>
          </div>

          <p className="mb-4 text-sm text-[var(--muted)]" aria-live="polite">
            Showing {filtered.length} product{filtered.length !== 1 && 's'}
            {category !== 'All' && ` in ${category}`}
          </p>

          {filtered.length ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((product) => (
                <li
                  key={product.id}
                  className="flex flex-col rounded-2xl border border-[var(--border)] bg-white p-4 transition hover:shadow-md"
                >
                  <div className="relative grid aspect-[4/3] place-items-center rounded-xl bg-[var(--surface)] text-[var(--primary)]">
                    <Icon name={product.icon} className="h-14 w-14" strokeWidth={1.4} />
                    <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[var(--muted)] ring-1 ring-[var(--border)]">
                      {product.category}
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    {product.brand}
                  </p>
                  <h3 className="mt-1 flex-1 text-sm font-semibold leading-snug text-[var(--ink)]">
                    {product.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-lg font-bold text-[var(--ink)]">
                      {formatPrice(product.price)}
                    </span>
                    <StockBadge status={product.stock} />
                  </div>
                  <Button
                    variant="dark"
                    size="sm"
                    className="mt-4 w-full whitespace-nowrap"
                    onClick={() => openStock(product)}
                    aria-label={`Check availability and reserve ${product.name} for Click & Collect`}
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Reserve for pickup
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--border)] bg-white p-10 text-center">
              <p className="font-semibold text-[var(--ink)]">Nothing matches that filter.</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                We can probably order it in within 3–5 days.
              </p>
              <Button className="mt-4" onClick={() => openStock({ name: query, stock: 'cc' })}>
                Ask us to check
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
