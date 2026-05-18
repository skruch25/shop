import { ProductCard } from './ProductCard'
import { EmptyState } from '../ui/EmptyState'

export function ProductGrid({ products }) {
  if (!products.length) {
    return <EmptyState title="No products found" message="Adjust your filters or search query to discover more SHOP.CO pieces." action="Browse all products" to="/category/all" />
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-5">
      {products.map((product) => <ProductCard product={product} key={product.id} />)}
    </div>
  )
}
