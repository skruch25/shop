import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiHeart, FiMenu, FiSearch, FiShoppingCart, FiUser, FiX } from 'react-icons/fi'
import { AnimatePresence, motion } from 'framer-motion'
import { navItems } from '../constants/routes'
import { useCommerceStore, selectCartCount } from '../store/commerceStore'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const openDrawer = useCommerceStore((state) => state.openDrawer)
  const count = useCommerceStore(selectCartCount)

  const search = (event) => {
    event.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setQuery('')
      setMobileOpen(false)
    }
  }

  return (
    <>
      <div className="bg-ink text-white">
        <div className="container-page relative flex h-[38px] items-center justify-center text-center text-xs md:text-sm">
          <span>Sign up and get 20% off to your first order. </span>
          <Link className="ml-1 border-b border-white font-medium" to="/category/all">Sign Up Now</Link>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-transparent bg-white/95 backdrop-blur">
        <div className="container-page grid min-h-20 grid-cols-[auto_1fr_auto] items-center gap-4 lg:min-h-24 lg:grid-cols-[auto_auto_1fr_auto] lg:gap-10">
          <button className="lg:hidden" type="button" aria-label="Open menu" onClick={() => setMobileOpen(true)}><FiMenu size={24} /></button>
          <Link className="font-display text-[25px] font-black leading-none md:text-[32px]" to="/">SHOP.CO</Link>
          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink className="text-base transition hover:text-muted" to={item.href} key={item.label}>{item.label}</NavLink>
            ))}
          </nav>
          <form className="hidden lg:block" onSubmit={search}>
            <Input value={query} onChange={(event) => setQuery(event.target.value)} icon={<FiSearch />} placeholder="Search for products..." />
          </form>
          <div className="flex items-center gap-3 justify-self-end">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => navigate('/search')} aria-label="Search"><FiSearch size={22} /></Button>
            <Button variant="ghost" size="icon" onClick={openDrawer} aria-label="Cart">
              <span className="relative"><FiShoppingCart size={23} />{count > 0 && <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] text-white">{count}</span>}</span>
            </Button>
            <Button as={Link} to="/wishlist" variant="ghost" size="icon" aria-label="Wishlist"><FiHeart size={23} /></Button>
            <Button as={Link} to="/profile" variant="ghost" size="icon" aria-label="Profile"><FiUser size={23} /></Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.button className="absolute inset-0 bg-black/40" aria-label="Close menu" onClick={() => setMobileOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside className="relative h-full w-[86%] max-w-sm bg-white p-5" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}>
              <div className="flex items-center justify-between">
                <Link className="font-display text-[28px] font-black" to="/" onClick={() => setMobileOpen(false)}>SHOP.CO</Link>
                <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close"><FiX size={26} /></button>
              </div>
              <form className="mt-6" onSubmit={search}>
                <Input value={query} onChange={(event) => setQuery(event.target.value)} icon={<FiSearch />} placeholder="Search products" />
              </form>
              <nav className="mt-8 grid gap-5 text-lg font-medium">
                {navItems.map((item) => <Link key={item.label} to={item.href} onClick={() => setMobileOpen(false)}>{item.label}</Link>)}
                <Link to="/wishlist" onClick={() => setMobileOpen(false)}>Wishlist</Link>
                <Link to="/profile" onClick={() => setMobileOpen(false)}>Profile</Link>
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
