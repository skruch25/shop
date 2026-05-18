import { classNames } from '../utils/format'

export function ProductArt({ product, compact = false }) {
  const color = product.colorHex || '#111'
  if (product.image) {
    return (
      <div className={classNames('relative grid overflow-hidden bg-[#F0EEED]', compact ? 'h-24 w-24 rounded-xl' : 'aspect-[295/298] w-full rounded-figma')}>
        <img
          src={product.image}
          alt={product.name}
          className={classNames('m-auto h-full w-full object-contain', compact ? 'p-1' : 'p-2')}
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <div className={classNames('relative grid overflow-hidden rounded-figma bg-[#F0EEED]', compact ? 'h-24 w-24 rounded-xl' : 'aspect-[295/298] w-full')} style={{ '--garment': color }}>
      <div className="absolute inset-x-[30%] top-[18%] h-px bg-black/15" />
      <div className={classNames('m-auto', compact ? 'scale-50' : 'scale-100')}>
        {product.art?.includes('jeans') && <div className="h-44 w-28 rounded-t-xl rounded-b-[26px] bg-[linear-gradient(90deg,var(--garment)_0_44%,transparent_45%_55%,color-mix(in_srgb,var(--garment)_82%,white)_56%)]" />}
        {product.art === 'shorts' && <div className="h-28 w-40 rounded-t-xl rounded-b-[28px] bg-[linear-gradient(90deg,var(--garment)_0_45%,transparent_46%_54%,color-mix(in_srgb,var(--garment)_85%,black)_55%)]" />}
        {product.art?.includes('shirt') && (
          <div className="relative h-40 w-40 rounded-t-2xl rounded-b-xl bg-[linear-gradient(90deg,transparent_0_45%,rgba(255,255,255,.55)_46%_48%,transparent_49%),var(--garment)] before:absolute before:left-[-44px] before:top-4 before:h-16 before:w-16 before:rotate-[24deg] before:rounded-xl before:bg-[var(--garment)] after:absolute after:right-[-44px] after:top-4 after:h-16 after:w-16 after:rotate-[-24deg] after:rounded-xl after:bg-[var(--garment)]" />
        )}
        {(product.art?.includes('tee') || product.art === 'polo') && (
          <div className="relative h-36 w-36 rounded-t-2xl rounded-b-xl bg-[var(--garment)] before:absolute before:left-[-48px] before:top-3 before:h-16 before:w-16 before:rotate-[23deg] before:rounded-xl before:bg-[var(--garment)] after:absolute after:right-[-48px] after:top-3 after:h-16 after:w-16 after:rotate-[-23deg] after:rounded-xl after:bg-[var(--garment)]">
            {product.art?.includes('stripe') && <span className="absolute inset-x-4 top-16 h-3 rounded-full bg-white/70" />}
            {product.art?.includes('graphic') && <span className="absolute left-1/2 top-16 h-11 w-11 -translate-x-1/2 rounded-full border-4 border-black/30" />}
          </div>
        )}
      </div>
    </div>
  )
}
