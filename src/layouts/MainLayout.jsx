import { Outlet } from 'react-router-dom'
import { Navbar } from '../shared/Navbar'
import { Footer } from '../shared/Footer'
import { CartDrawer } from '../ecommerce/CartDrawer'
import { ToastStack } from '../ui/Toast'

export function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <CartDrawer />
      <ToastStack />
    </>
  )
}
