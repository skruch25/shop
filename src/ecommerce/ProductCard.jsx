import { memo } from 'react'
import { Link } from 'react-router-dom'
import { FiHeart, FiShoppingCart } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Rating } from '../ui/Rating'
import { useCommerceStore } from '../store/commerceStore'
import { currency } from '../utils/format'
import { ProductArt } from './ProductArt'

export const ProductCard = memo(function ProductCard({ product }) {
  const addToCart = useCommerceStore((state) => state.addToCart)
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist)
  const wishlist = useCommerceStore((state) => state.wishlist)
  const saved = wishlist.some((item) => item.id === product.id)

  return (
    <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="group">
      <Link to={`/product/${product.slug}`} aria-label={product.name}>
        <ProductArt product={product} />
      </Link>
      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/product/${product.slug}`} className="text-base font-bold leading-tight transition hover:text-muted md:text-xl">{product.name}</Link>
          <button type="button" className={saved ? 'text-danger' : 'text-black/40 hover:text-ink'} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist">
            <FiHeart size={21} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <Rating value={product.rating} />
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <strong className="text-xl md:text-2xl">{currency(product.price)}</strong>
          {product.oldPrice && <del className="text-xl font-bold text-black/40 md:text-2xl">{currency(product.oldPrice)}</del>}
          {product.discount > 0 && <Badge tone="danger">-{product.discount}%</Badge>}
        </div>
        <Button variant="outline" size="sm" className="mt-4 w-full opacity-100 md:opacity-0 md:group-hover:opacity-100" onClick={() => addToCart(product)}>
          <FiShoppingCart /> Add to Cart
        </Button>
      </div>
    </motion.article>
  )
})
