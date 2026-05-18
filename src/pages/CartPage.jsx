import { Link, useNavigate } from 'react-router-dom'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Button } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { ProductArt } from '../ecommerce/ProductArt'
import { CartSummary } from '../ecommerce/CartSummary'
import { useCommerceStore, selectCartTotal } from '../store/commerceStore'
import { currency } from '../utils/format'

export function CartPage() {
  const navigate = useNavigate()
  const cart = useCommerceStore((state) => state.cart)
  const total = useCommerceStore(selectCartTotal)
  const updateQuantity = useCommerceStore((state) => state.updateQuantity)
  const removeFromCart = useCommerceStore((state) => state.removeFromCart)

  return (
    <main>
      <Breadcrumb items={[{ label: 'Cart' }]} />
      <section className="container-page pb-20">
        <h1 className="display-title text-[32px] md:text-[40px]">YOUR CART</h1>
        {cart.length === 0 ? (
          <div className="mt-8"><EmptyState title="Your cart is empty" message="Your selected products will appear here as soon as you add them." action="Shop Now" to="/category/all" /></div>
        ) : (
          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_505px]">
            <div className="figma-card divide-y divide-line p-5 md:p-6">
              {cart.map((item) => (
                <article className="flex gap-4 py-5 first:pt-0 last:pb-0" key={item.key}>
                  <ProductArt product={item} compact />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link to={`/product/${item.slug}`} className="text-xl font-bold">{item.name}</Link>
                        <p className="mt-1 text-sm text-muted">Size: {item.size}</p>
                        <p className="text-sm text-muted">Color: {item.color}</p>
                      </div>
                      <button type="button" className="text-danger" onClick={() => removeFromCart(item.key)} aria-label="Remove"><FiTrash2 size={22} /></button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <strong className="text-2xl">{currency(item.price)}</strong>
                      <div className="flex h-11 items-center rounded-full bg-smoke">
                        <button className="px-4" type="button" onClick={() => updateQuantity(item.key, item.quantity - 1)}><FiMinus /></button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button className="px-4" type="button" onClick={() => updateQuantity(item.key, item.quantity + 1)}><FiPlus /></button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <CartSummary total={total} onCheckout={() => navigate('/checkout')} />
          </div>
        )}
      </section>
    </main>
  )
}
