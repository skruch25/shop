import { products } from '../data/products'

export const productService = {
  async list() {
    return products
  },

  async getBySlug(slug) {
    const product = products.find((item) => item.slug === slug)
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
}
