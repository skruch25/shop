import { FiMail, FiMapPin, FiPackage, FiUser } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { Breadcrumb } from '../ui/Breadcrumb'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'

export function ProfilePage() {
  return (
    <main>
      <Breadcrumb items={[{ label: 'Profile' }]} />
      <section className="container-page pb-20">
        <h1 className="display-title text-[32px] md:text-[40px]">PROFILE</h1>
        <div className="mt-8 grid gap-5 lg:grid-cols-[360px_1fr]">
          <Card className="p-6">
            <div className="grid h-24 w-24 place-items-center rounded-full bg-smoke">
              <FiUser size={40} />
            </div>
            <h2 className="mt-6 text-2xl font-bold">SHOP.CO Customer</h2>
            <p className="mt-2 text-muted">Premium account dashboard</p>
            <div className="mt-6 grid gap-3 text-sm text-muted">
              <span className="flex items-center gap-3"><FiMail /> customer@shop.co</span>
              <span className="flex items-center gap-3"><FiMapPin /> Tashkent, Uzbekistan</span>
            </div>
          </Card>
          <div className="grid gap-5 md:grid-cols-2">
            <Card className="p-6">
              <FiPackage size={28} />
              <h2 className="mt-4 text-xl font-bold">Orders</h2>
              <p className="mt-2 text-muted">Track recent purchases and delivery status.</p>
              <Button variant="outline" className="mt-6">View Orders</Button>
            </Card>
            <Card className="p-6">
              <FiHeartIcon />
              <h2 className="mt-4 text-xl font-bold">Saved Items</h2>
              <p className="mt-2 text-muted">Open your wishlist to continue shopping.</p>
              <Button as={Link} to="/wishlist" variant="outline" className="mt-6">Open Wishlist</Button>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}

function FiHeartIcon() {
  return (
    <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  )
}
