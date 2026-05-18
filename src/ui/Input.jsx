import { forwardRef } from 'react'
import { classNames } from '../utils/format'

export const Input = forwardRef(function Input({ icon, error, className = '', ...props }, ref) {
  return (
    <div>
      <label className={classNames('flex h-12 items-center gap-3 rounded-full bg-smoke px-5 transition focus-within:bg-white focus-within:ring-1 focus-within:ring-ink/20', error && 'ring-1 ring-danger', className)}>
        {icon && <span className="text-lg text-black/40">{icon}</span>}
        <input ref={ref} className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-black/40" {...props} />
      </label>
      {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}
    </div>
  )
})
