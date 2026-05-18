export const routes = {
  home: '/',
  category: '/category/:category',
  product: '/product/:slug',
  cart: '/cart',
  checkout: '/checkout',
  wishlist: '/wishlist',
  search: '/search',
}

export const navItems = [
  { label: 'Shop', href: '/category/all' },
  { label: 'On Sale', href: '/category/on-sale' },
  { label: 'New Arrivals', href: '/category/new-arrivals' },
  { label: 'Brands', href: '/#brands' },
]
