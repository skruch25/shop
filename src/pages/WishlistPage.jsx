import { Breadcrumb } from '../ui/Breadcrumb'
import { EmptyState } from '../ui/EmptyState'
import { ProductGrid } from '../ecommerce/ProductGrid'
import { useCommerceStore } from '../store/commerceStore'

export function WishlistPage() {
  const wishlist = useCommerceStore((state) => state.wishlist)
  return (
    <main>
      <Breadcrumb items={[{ label: 'Wishlist' }]} />
      <section className="container-page pb-20">
        <h1 className="display-title text-[32px] md:text-[40px]">WISHLIST</h1>
        <div className="mt-8">
          {wishlist.length ? <ProductGrid products={wishlist} /> : <EmptyState title="Wishlist is empty" message="Save products you love and return to them later." action="Explore products" to="/category/all" />}
        </div>
      </section>
    </main>
  )
}
