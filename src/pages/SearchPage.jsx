import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { products } from '../data/products'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Input } from '../ui/Input'
import { ProductGrid } from '../ecommerce/ProductGrid'
import { useDebouncedValue } from '../hooks/useDebouncedValue'

export function SearchPage() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const debounced = useDebouncedValue(query)
  const result = useMemo(() => products.filter((product) => product.name.toLowerCase().includes(debounced.toLowerCase()) || product.category.toLowerCase().includes(debounced.toLowerCase())), [debounced])

  return (
    <main>
      <Breadcrumb items={[{ label: 'Search' }]} />
      <section className="container-page pb-20">
        <h1 className="display-title text-[32px] md:text-[40px]">SEARCH</h1>
        <div className="mt-6 max-w-xl"><Input icon={<FiSearch />} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for products..." /></div>
        <div className="mt-9"><ProductGrid products={result} /></div>
      </section>
    </main>
  )
}
