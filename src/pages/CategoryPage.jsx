import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FiSliders } from 'react-icons/fi'
import { AnimatePresence, motion } from 'framer-motion'
import { products } from '../data/products'
import { priceBounds } from '../data/filters'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Button } from '../ui/Button'
import { Select } from '../ui/Select'
import { Pagination } from '../ui/Pagination'
import { ProductGrid } from '../ecommerce/ProductGrid'
import { ProductFilters } from '../ecommerce/ProductFilters'

const pageSize = 9

const labels = {
  all: 'Casual',
  casual: 'Casual',
  formal: 'Formal',
  party: 'Party',
  gym: 'Gym',
  'on-sale': 'On Sale',
  'new-arrivals': 'New Arrivals',
}

export function CategoryPage() {
  const { category = 'all' } = useParams()
  const [sort, setSort] = useState('popular')
  const [page, setPage] = useState(1)
  const [mobileFilters, setMobileFilters] = useState(false)
  const [filters, setFilters] = useState({ categories: [], colors: [], maxPrice: priceBounds.max })

  const filtered = useMemo(() => {
    const base = products.filter((product) => {
      const routeMatch = category === 'all' || product.collection === category
      const categoryMatch = filters.categories.length === 0 || filters.categories.includes(product.category)
      const colorMatch = filters.colors.length === 0 || filters.colors.includes(product.color)
      return routeMatch && categoryMatch && colorMatch && product.price <= filters.maxPrice
    })
    return [...base].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      return b.reviews - a.reviews
    })
  }, [category, filters, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <main>
      <Breadcrumb items={[{ label: labels[category] || 'Category' }]} />
      <section className="container-page grid gap-8 pb-20 lg:grid-cols-[295px_1fr]">
        <div className="hidden lg:block"><ProductFilters filters={filters} setFilters={setFilters} /></div>
        <div>
          <div className="mb-7 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-[32px] font-bold md:text-[40px]">{labels[category] || 'Category'}</h1>
              <p className="mt-1 text-sm text-muted">Showing {visible.length} of {filtered.length} Products</p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={sort} onChange={setSort} options={[{ value: 'popular', label: 'Most Popular' }, { value: 'rating', label: 'Best Rating' }, { value: 'price-low', label: 'Price: Low to High' }, { value: 'price-high', label: 'Price: High to Low' }]} />
              <Button variant="ghost" size="icon" className="bg-smoke lg:hidden" onClick={() => setMobileFilters(true)} aria-label="Open filters"><FiSliders /></Button>
            </div>
          </div>
          <ProductGrid products={visible} />
          <div className="mt-10"><Pagination page={page} pages={pages} onChange={setPage} /></div>
        </div>
      </section>
      <AnimatePresence>
        {mobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.button className="absolute inset-0 bg-black/40" aria-label="Close filters" onClick={() => setMobileFilters(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-auto rounded-t-[24px] bg-white p-4" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}>
              <ProductFilters filters={filters} setFilters={setFilters} mobileClose={() => setMobileFilters(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  )
}
