export function Rating({ value = 5, showValue = true }) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1)
  return (
    <div className="flex items-center gap-1" aria-label={`${value} out of 5 stars`}>
      {stars.map((star) => (
        <span key={star} className={star <= Math.round(value) ? 'text-gold' : 'text-black/20'}>★</span>
      ))}
      {showValue && <span className="ml-2 text-sm text-ink">{value}/5</span>}
    </div>
  )
}
