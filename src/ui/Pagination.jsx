import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Button } from './Button'
import { classNames } from '../utils/format'

export function Pagination({ page, pages, onChange }) {
  return (
    <nav className="flex items-center justify-between border-t border-line pt-5" aria-label="Pagination">
      <Button variant="outline" size="sm" disabled={page === 1} onClick={() => onChange(page - 1)}><FiChevronLeft /> Previous</Button>
      <div className="flex gap-1">
        {Array.from({ length: pages }, (_, index) => index + 1).map((item) => (
          <button key={item} type="button" onClick={() => onChange(item)} className={classNames('h-10 w-10 rounded-lg text-sm font-medium', item === page ? 'bg-smoke text-ink' : 'text-muted hover:bg-smoke')}>
            {item}
          </button>
        ))}
      </div>
      <Button variant="outline" size="sm" disabled={page === pages} onClick={() => onChange(page + 1)}>Next <FiChevronRight /></Button>
    </nav>
  )
}
