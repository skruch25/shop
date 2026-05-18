import { AnimatePresence, motion } from 'framer-motion'
import { useCommerceStore } from '../store/commerceStore'

export function ToastStack() {
  const toasts = useCommerceStore((state) => state.toasts)
  return (
    <div className="fixed right-4 top-4 z-[70] grid gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div key={toast.id} className="w-80 rounded-figma border border-line bg-white p-4 shadow-card" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
            <p className="font-bold">{toast.title}</p>
            <p className="mt-1 text-sm text-muted">{toast.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
