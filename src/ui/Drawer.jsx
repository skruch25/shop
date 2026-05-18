import { AnimatePresence, motion } from 'framer-motion'
import { IoClose } from 'react-icons/io5'
import { Button } from './Button'

export function Drawer({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="fixed inset-0 z-40 bg-black/45"
            aria-label="Close drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[430px] flex-col bg-white shadow-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          >
            <header className="flex h-20 items-center justify-between border-b border-line px-6">
              <h2 className="text-xl font-bold">{title}</h2>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
                <IoClose size={24} />
              </Button>
            </header>
            <div className="flex-1 overflow-auto p-6">{children}</div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
