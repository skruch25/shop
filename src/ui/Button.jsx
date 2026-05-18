import { forwardRef } from 'react'
import { classNames } from '../utils/format'

const variants = {
  primary: 'bg-ink text-white hover:bg-black/80',
  secondary: 'bg-white text-ink hover:bg-smoke',
  outline: 'border border-line bg-white text-ink hover:border-ink/30',
  ghost: 'bg-transparent text-ink hover:bg-smoke',
}

export const Button = forwardRef(function Button(
  { as: Component = 'button', variant = 'primary', size = 'md', className = '', children, ...props },
  ref,
) {
  const sizes = {
    sm: 'h-10 px-5 text-sm',
    md: 'h-12 px-8 text-sm md:text-base',
    lg: 'h-[52px] px-12 text-base',
    icon: 'h-10 w-10 p-0',
  }

  return (
    <Component
      ref={ref}
      className={classNames(
        'focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium transition duration-200 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
})
