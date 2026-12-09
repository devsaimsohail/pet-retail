import { Truck, Wallet } from 'lucide-react'
import { formatPrice } from '../lib/utils'
import { Container } from './ui'

export default function DeliveryBanner({ cfg }) {
  const delivery = cfg.delivery
  return (
    <div className="bg-[var(--highlight)] text-[var(--ink)]">
      <Container className="flex flex-col items-start gap-2 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-center sm:gap-6">
        <span className="flex items-center gap-2 font-bold">
          <Truck className="h-5 w-5" aria-hidden="true" /> Same-day local delivery: order
          before {delivery.sameDayCutoff}
        </span>
        <span className="flex items-center gap-2">
          <Wallet className="h-4 w-4" aria-hidden="true" /> Free over{' '}
          {formatPrice(delivery.freeOver)} · otherwise {formatPrice(delivery.flatFee)} within{' '}
          {delivery.radius}
        </span>
      </Container>
    </div>
  )
}
