import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { classNames } from '../utils/format'

export function Accordion({ items }) {
  const [open, setOpen] = useState(items[0]?.title)
  return (
    <div className="divide-y divide-line">
      {items.map((item) => (
        <section key={item.title}>
          <button className="flex w-full items-center justify-between py-5 text-left font-bold" onClick={() => setOpen(open === item.title ? '' : item.title)} type="button">
            {item.title}
            <FiChevronDown className={classNames('transition', open === item.title && 'rotate-180')} />
          </button>
          {open === item.title && <div className="pb-5 text-sm leading-6 text-muted">{item.content}</div>}
        </section>
      ))}
    </div>
  )
}
