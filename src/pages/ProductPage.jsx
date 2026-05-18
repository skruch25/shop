import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiMinus, FiPlus } from 'react-icons/fi'
import { products } from '../data/products'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Button } from '../ui/Button'
import { Rating } from '../ui/Rating'
import { Tabs } from '../ui/Tabs'
import { Accordion } from '../ui/Accordion'
import { ProductGallery } from '../ecommerce/ProductGallery'
import { ProductCard } from '../ecommerce/ProductCard'
import { useCommerceStore } from '../store/commerceStore'
import { currency } from '../utils/format'

export function ProductPage() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug) || products[0]
  const [size, setSize] = useState(product.sizes[1])
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState('details')
  const addToCart = useCommerceStore((state) => state.addToCart)

  const related = useMemo(() => products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4), [product])

  return (
    <main>
      <Breadcrumb items={[{ label: product.category, href: `/category/${product.collection}` }, { label: product.name }]} />
      <section className="container-page grid gap-10 pb-16 lg:grid-cols-2">
        <ProductGallery product={product} />
        <div>
          <h1 className="display-title text-[32px] md:text-[40px]">{product.name}</h1>
          <div className="mt-3"><Rating value={product.rating} /></div>
          <div className="mt-3 flex items-center gap-3">
            <strong className="text-[32px]">{currency(product.price)}</strong>
            {product.oldPrice && <del className="text-[32px] font-bold text-black/30">{currency(product.oldPrice)}</del>}
            {product.discount > 0 && <span className="rounded-full bg-danger/10 px-4 py-1 text-sm font-medium text-danger">-{product.discount}%</span>}
          </div>
          <p className="mt-5 border-b border-line pb-6 leading-6 text-muted">{product.description}</p>
          <div className="border-b border-line py-6">
            <p className="mb-4 text-muted">Select Colors</p>
            <div className="flex gap-4"><span className="h-9 w-9 rounded-full ring-2 ring-ink ring-offset-2" style={{ background: product.colorHex }} /><span className="h-9 w-9 rounded-full bg-[#314F4A]" /><span className="h-9 w-9 rounded-full bg-[#31344F]" /></div>
          </div>
          <div className="border-b border-line py-6">
            <p className="mb-4 text-muted">Choose Size</p>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((item) => <button key={item} type="button" onClick={() => setSize(item)} className={`rounded-full px-6 py-3 text-sm ${size === item ? 'bg-ink text-white' : 'bg-smoke text-muted'}`}>{item}</button>)}
            </div>
          </div>
          <div className="mt-6 grid grid-cols-[150px_1fr] gap-4">
            <div className="flex h-[52px] items-center justify-between rounded-full bg-smoke px-5">
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}><FiMinus /></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity(quantity + 1)}><FiPlus /></button>
            </div>
            <Button onClick={() => addToCart(product, { size, quantity })}>Add to Cart</Button>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <Tabs tabs={[{ label: 'Product Details', value: 'details' }, { label: 'Rating & Reviews', value: 'reviews' }, { label: 'FAQs', value: 'faq' }]} active={tab} onChange={setTab} />
        <div className="py-8">
          {tab === 'details' && <Accordion items={product.details.map((detail, index) => ({ title: `Detail ${index + 1}`, content: detail }))} />}
          {tab === 'reviews' && <div className="grid gap-5 md:grid-cols-2"><p className="figma-card p-6 leading-6 text-muted">“Beautiful quality and clean fit. It looks exactly like the premium SHOP.CO style.”</p><p className="figma-card p-6 leading-6 text-muted">“Fast delivery, thoughtful packaging, and the fabric feels durable.”</p></div>}
          {tab === 'faq' && <Accordion items={[{ title: 'How does the fit run?', content: 'The collection follows a relaxed contemporary fit. Choose your regular size for the intended silhouette.' }, { title: 'Can I return it?', content: 'Returns are accepted within 30 days if the item is unworn and in its original condition.' }]} />}
        </div>
      </section>

      <section className="container-page pb-20 text-center">
        <h2 className="section-title">YOU MIGHT ALSO LIKE</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 text-left lg:grid-cols-4 xl:gap-5">
          {related.map((item) => <ProductCard product={item} key={item.id} />)}
        </div>
        <Button as={Link} to="/category/all" variant="outline" className="mt-9">View All</Button>
      </section>
    </main>
  )
}
