import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'

export function Breadcrumb({ items }) {
  return (
    <nav className="container-page flex items-center gap-2 border-t border-line py-6 text-sm text-muted" aria-label="Breadcrumb">
      <Link to="/" className="hover:text-ink">Home</Link>
      {items.map((item) => (
        <span className="flex items-center gap-2" key={item.label}>
          <FiChevronRight />
          {item.href ? <Link to={item.href} className="hover:text-ink">{item.label}</Link> : <span className="text-ink">{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}
