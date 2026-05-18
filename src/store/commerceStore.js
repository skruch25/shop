import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCommerceStore = create(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      drawerOpen: false,
      toasts: [],

      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),

      addToast: (toast) => {
        const id = crypto.randomUUID()
        set((state) => ({ toasts: [...state.toasts, { id, ...toast }] }))
        window.setTimeout(() => get().removeToast(id), 2800)
      },
      removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),

      addToCart: (product, options = {}) => {
        const size = options.size || product.sizes?.[1] || 'Medium'
        const color = options.color || product.color
        const key = `${product.id}-${size}-${color}`
        set((state) => {
          const exists = state.cart.find((item) => item.key === key)
          if (exists) {
            return {
              cart: state.cart.map((item) =>
                item.key === key ? { ...item, quantity: item.quantity + (options.quantity || 1) } : item,
              ),
              drawerOpen: true,
            }
          }
          return {
            cart: [
              ...state.cart,
              { key, productId: product.id, slug: product.slug, name: product.name, price: product.price, art: product.art, colorHex: product.colorHex, image: product.image, color, size, quantity: options.quantity || 1 },
            ],
            drawerOpen: true,
          }
        })
        get().addToast({ title: 'Added to cart', message: product.name })
      },

      removeFromCart: (key) => set((state) => ({ cart: state.cart.filter((item) => item.key !== key) })),
      updateQuantity: (key, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) => (item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item)),
        })),
      clearCart: () => set({ cart: [] }),

      toggleWishlist: (product) => {
        const exists = get().wishlist.some((item) => item.id === product.id)
        set((state) => ({
          wishlist: exists ? state.wishlist.filter((item) => item.id !== product.id) : [...state.wishlist, product],
        }))
        get().addToast({ title: exists ? 'Removed from wishlist' : 'Saved to wishlist', message: product.name })
      },
    }),
    {
      name: 'shop-co-commerce',
      partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist }),
    },
  ),
)

export const selectCartTotal = (state) => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
export const selectCartCount = (state) => state.cart.reduce((sum, item) => sum + item.quantity, 0)
