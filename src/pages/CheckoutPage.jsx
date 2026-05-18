import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { EmptyState } from '../ui/EmptyState'
import { CartSummary } from '../ecommerce/CartSummary'
import { useCommerceStore, selectCartTotal } from '../store/commerceStore'

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zip: yup.string().min(4, 'Enter a valid ZIP').required('ZIP is required'),
})

export function CheckoutPage() {
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const cart = useCommerceStore((state) => state.cart)
  const total = useCommerceStore(selectCartTotal)
  const clearCart = useCommerceStore((state) => state.clearCart)
  const addToast = useCommerceStore((state) => state.addToast)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) })

  const submit = async () => {
    setSubmitting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 650))
    clearCart()
    addToast({ title: 'Order placed', message: 'Your SHOP.CO checkout is complete.' })
    navigate('/')
  }

  if (cart.length === 0) {
    return <main><Breadcrumb items={[{ label: 'Checkout' }]} /><section className="container-page pb-20"><EmptyState title="Nothing to checkout" message="Add products to your cart before starting checkout." action="Browse products" to="/category/all" /></section></main>
  }

  return (
    <main>
      <Breadcrumb items={[{ label: 'Checkout' }]} />
      <section className="container-page grid gap-8 pb-20 lg:grid-cols-[1fr_505px]">
        <form className="figma-card p-6" onSubmit={handleSubmit(submit)}>
          <h1 className="display-title text-[32px] md:text-[40px]">CHECKOUT</h1>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Input placeholder="Full name" {...register('name')} error={errors.name?.message} />
            <Input placeholder="Email address" {...register('email')} error={errors.email?.message} />
            <Input placeholder="Street address" className="md:col-span-2" {...register('address')} error={errors.address?.message} />
            <Input placeholder="City" {...register('city')} error={errors.city?.message} />
            <Input placeholder="ZIP code" {...register('zip')} error={errors.zip?.message} />
          </div>
          <Button className="mt-8 w-full md:w-auto" disabled={submitting}>{submitting ? 'Placing Order...' : 'Place Order'}</Button>
        </form>
        <CartSummary total={total} onCheckout={handleSubmit(submit)} submitting={submitting} />
      </section>
    </main>
  )
}
