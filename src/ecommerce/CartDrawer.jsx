import { Link } from 'react-router-dom'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import { Drawer } from '../ui/Drawer'
import { Button } from '../ui/Button'
import { ProductArt } from './ProductArt'
import { useCommerceStore, selectCartTotal } from '../store/commerceStore'
import { currency } from '../utils/format'

export function CartDrawer() {
  const open = useCommerceStore((state) => state.drawerOpen)
  const close = useCommerceStore((state) => state.closeDrawer)
  const cart = useCommerceStore((state) => state.cart)
  const total = useCommerceStore(selectCartTotal)
  const updateQuantity = useCommerceStore((state) => state.updateQuantity)
  const removeFromCart = useCommerceStore((state) => state.removeFromCart)

  return (
    <Drawer open={open} onClose={close} title="Your Cart">
      {cart.length === 0 ? (
        <div className="grid h-full place-items-center text-center">
          <div>
            <p className="text-xl font-bold">Your cart is empty</p>
            <p className="mt-2 text-muted">Add a few SHOP.CO pieces and they will appear here.</p>
            <Button as={Link} to="/category/all" onClick={close} className="mt-6">Start Shopping</Button>
          </div>
        </div>
      ) : (
        <div className="flex min-h-full flex-col">
          <div className="grid gap-5">
            {cart.map((item) => (
              <article className="flex gap-4 border-b border-line pb-5" key={item.key}>
                <ProductArt product={item} compact />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/product/${item.slug}`} onClick={close} className="font-bold leading-tight">{item.name}</Link>
                    <button type="button" className="text-danger" onClick={() => removeFromCart(item.key)} aria-label="Remove item"><FiTrash2 /></button>
                  </div>
                  <p className="mt-1 text-xs text-muted">Size: {item.size}</p>
                  <p className="text-xs text-muted">Color: {item.color}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <strong>{currency(item.price)}</strong>
                    <div className="flex h-9 items-center rounded-full bg-smoke">
                      <button className="px-3" type="button" onClick={() => updateQuantity(item.key, item.quantity - 1)}><FiMinus /></button>
                      <span className="w-7 text-center text-sm">{item.quantity}</span>
                      <button className="px-3" type="button" onClick={() => updateQuantity(item.key, item.quantity + 1)}><FiPlus /></button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-auto border-t border-line pt-5">
            <div className="mb-4 flex items-center justify-between text-xl font-bold"><span>Total</span><span>{currency(total)}</span></div>
            <Button as={Link} to="/checkout" onClick={close} className="w-full">Go to Checkout</Button>
            <Button as={Link} to="/cart" variant="outline" onClick={close} className="mt-3 w-full">View Cart</Button>
          </div>
        </div>
      )}
    </Drawer>
  )
}
