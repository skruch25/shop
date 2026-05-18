import { useState } from 'react'
import { ProductArt } from './ProductArt'
import { classNames } from '../utils/format'

export function ProductGallery({ product }) {
  const variants = [
    product,
    { ...product, colorHex: product.colorHex, art: product.art?.includes('tee') ? 'tee-stripe' : product.art },
    { ...product, colorHex: '#DCD8D1', art: product.art },
  ]
  const [active, setActive] = useState(0)

  return (
    <div className="grid gap-4 md:grid-cols-[152px_1fr]">
      <div className="order-2 grid grid-cols-3 gap-3 md:order-1 md:grid-cols-1">
        {variants.map((item, index) => (
          <button className={classNames('rounded-figma border', active === index ? 'border-ink' : 'border-transparent')} key={index} onClick={() => setActive(index)} type="button">
            <ProductArt product={item} compact />
          </button>
        ))}
      </div>
      <div className="order-1 md:order-2">
        <ProductArt product={variants[active]} />
      </div>
    </div>
  )
}
