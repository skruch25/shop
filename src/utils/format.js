export function currency(value) {
  return `$${Number(value).toLocaleString('en-US')}`
}

export function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function classNames(...values) {
  return values.filter(Boolean).join(' ')
}
