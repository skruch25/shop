import { FiSliders, FiX } from 'react-icons/fi'
import { categories, colors } from '../data/products'
import { priceBounds } from '../data/filters'
import { Button } from '../ui/Button'

export function ProductFilters({ filters, setFilters, mobileClose }) {
  const update = (key, value) => setFilters((state) => ({ ...state, [key]: value }))
  const toggleArray = (key, value) => {
    setFilters((state) => {
      const exists = state[key].includes(value)
      return { ...state, [key]: exists ? state[key].filter((item) => item !== value) : [...state[key], value] }
    })
  }

  return (
    <aside className="figma-card p-5 lg:sticky lg:top-28">
      <div className="flex items-center justify-between border-b border-line pb-5">
        <h2 className="text-xl font-bold">Filters</h2>
        {mobileClose ? <button type="button" onClick={mobileClose} aria-label="Close filters"><FiX size={22} /></button> : <FiSliders className="text-black/40" />}
      </div>

      <div className="space-y-6 py-6">
        <section>
          <h3 className="mb-4 font-bold">Category</h3>
          <div className="grid gap-3 text-muted">
            {categories.map((category) => (
              <label className="flex items-center justify-between gap-3" key={category}>
                <span>{category}</span>
                <input type="checkbox" checked={filters.categories.includes(category)} onChange={() => toggleArray('categories', category)} />
              </label>
            ))}
          </div>
        </section>

        <section className="border-t border-line pt-6">
          <h3 className="mb-4 font-bold">Price</h3>
          <input className="w-full accent-ink" type="range" min={priceBounds.min} max={priceBounds.max} value={filters.maxPrice} onChange={(event) => update('maxPrice', Number(event.target.value))} />
          <div className="mt-2 flex justify-between text-sm font-medium"><span>$50</span><span>${filters.maxPrice}</span></div>
        </section>

        <section className="border-t border-line pt-6">
          <h3 className="mb-4 font-bold">Colors</h3>
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => (
              <button key={color} type="button" onClick={() => toggleArray('colors', color)} className={`h-9 rounded-full border px-4 text-xs ${filters.colors.includes(color) ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}>{color}</button>
            ))}
          </div>
        </section>
      </div>

      <Button className="w-full" onClick={() => setFilters({ categories: [], colors: [], maxPrice: priceBounds.max })}>Apply Filter</Button>
    </aside>
  )
}
