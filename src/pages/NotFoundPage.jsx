import { EmptyState } from '../ui/EmptyState'

export function NotFoundPage() {
  return (
    <main className="container-page py-20">
      <EmptyState title="Page not found" message="The page you requested is not part of the SHOP.CO storefront." action="Back to homepage" to="/" />
    </main>
  )
}
