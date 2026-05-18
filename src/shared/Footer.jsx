import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'

const columns = [
  ['Company', 'About', 'Features', 'Works', 'Career'],
  ['Help', 'Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'],
  ['FAQ', 'Account', 'Manage Deliveries', 'Orders', 'Payments'],
  ['Resources', 'Free eBooks', 'Development Tutorial', 'How to Blog', 'Youtube Playlist'],
]

const payments = [
  { name: 'Visa', src: '/shopco-assets/visa.03cb6e6d.svg' },
  { name: 'Mastercard', src: '/shopco-assets/mastercard.3f58fc84.svg' },
  { name: 'PayPal', src: '/shopco-assets/paypal.656cb31f.svg' },
  { name: 'Apple Pay', src: '/shopco-assets/apple-pay.cd5a6b98.svg' },
  { name: 'Google Pay', src: '/shopco-assets/google-pay.61e7048b.svg' },
]

export function Footer() {
  return (
    <footer className="bg-smoke pt-36">
      <div className="container-page grid gap-10 border-b border-line pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div>
          <Link className="font-display text-[32px] font-black leading-none" to="/">SHOP.CO</Link>
          <p className="mt-6 max-w-[250px] text-sm leading-6 text-muted">We have clothes that suits your style and which you're proud to wear. From women to men.</p>
          <div className="mt-8 flex gap-3">
            {[FaXTwitter, FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, index) => (
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line bg-white" key={index}><Icon size={14} /></span>
            ))}
          </div>
        </div>
        {columns.map(([title, ...links]) => (
          <div key={title}>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[3px]">{title}</h3>
            <div className="grid gap-4 text-sm text-muted">
              {links.map((link) => <Link className="hover:text-ink" to="/" key={link}>{link}</Link>)}
            </div>
          </div>
        ))}
      </div>
      <div className="container-page flex flex-col gap-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <span>Shop.co © 2000-2026, All Rights Reserved</span>
        <div className="flex gap-3">
          {payments.map((item) => (
            <span className="grid h-8 w-12 place-items-center rounded-md bg-white shadow-sm" key={item.name}>
              <img className="h-auto max-h-4 w-auto max-w-9" src={item.src} alt={item.name} />
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
