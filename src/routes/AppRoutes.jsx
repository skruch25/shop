import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { SkeletonLoader } from '../ui/SkeletonLoader'

const HomePage = lazy(() => import('../pages/HomePage').then((module) => ({ default: module.HomePage })))
const CategoryPage = lazy(() => import('../pages/CategoryPage').then((module) => ({ default: module.CategoryPage })))
const ProductPage = lazy(() => import('../pages/ProductPage').then((module) => ({ default: module.ProductPage })))
const CartPage = lazy(() => import('../pages/CartPage').then((module) => ({ default: module.CartPage })))
const CheckoutPage = lazy(() => import('../pages/CheckoutPage').then((module) => ({ default: module.CheckoutPage })))
const WishlistPage = lazy(() => import('../pages/WishlistPage').then((module) => ({ default: module.WishlistPage })))
const ProfilePage = lazy(() => import('../pages/ProfilePage').then((module) => ({ default: module.ProfilePage })))
const SearchPage = lazy(() => import('../pages/SearchPage').then((module) => ({ default: module.SearchPage })))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))

const withSuspense = (element) => (
  <Suspense fallback={<div className="container-page py-20"><SkeletonLoader /></div>}>
    {element}
  </Suspense>
)

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: withSuspense(<HomePage />) },
      { path: '/category/:category', element: withSuspense(<CategoryPage />) },
      { path: '/product/:slug', element: withSuspense(<ProductPage />) },
      { path: '/cart', element: withSuspense(<CartPage />) },
      { path: '/checkout', element: withSuspense(<CheckoutPage />) },
      { path: '/wishlist', element: withSuspense(<WishlistPage />) },
      { path: '/profile', element: withSuspense(<ProfilePage />) },
      { path: '/search', element: withSuspense(<SearchPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
])

export function AppRoutes() {
  return <RouterProvider router={router} />
}
