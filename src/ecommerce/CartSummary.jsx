import { FiTag } from 'react-icons/fi'
import { currency } from '../utils/format'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

export function CartSummary({ total, onCheckout, submitting = false }) {
  const discount = Math.round(total * 0.2)
  const delivery = total > 0 ? 15 : 0
  const grandTotal = total - discount + delivery

  return (
    <aside className="figma-card p-5 md:p-6">
      <h2 className="text-2xl font-bold">Order Summary</h2>
      <div className="mt-6 grid gap-5 border-b border-line pb-5 text-xl">
        <div className="flex justify-between text-muted"><span>Subtotal</span><span className="font-bold text-ink">{currency(total)}</span></div>
        <div className="flex justify-between text-muted"><span>Discount (-20%)</span><span className="font-bold text-danger">-{currency(discount)}</span></div>
        <div className="flex justify-between text-muted"><span>Delivery Fee</span><span className="font-bold text-ink">{currency(delivery)}</span></div>
      </div>
      <div className="mt-5 flex justify-between text-xl"><span>Total</span><strong>{currency(grandTotal)}</strong></div>
      <div className="mt-6 flex gap-3">
        <Input icon={<FiTag />} placeholder="Add promo code" className="flex-1" />
        <Button className="px-8">Apply</Button>
      </div>
      <Button className="mt-6 w-full" onClick={onCheckout} disabled={total === 0 || submitting}>{submitting ? 'Processing...' : 'Go to Checkout'}</Button>
    </aside>
  )
}
