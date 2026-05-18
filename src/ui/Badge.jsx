import { classNames } from '../utils/format'

export function Badge({ children, tone = 'neutral', className = '' }) {
  const tones = {
    neutral: 'bg-smoke text-ink',
    danger: 'bg-danger/10 text-danger',
    dark: 'bg-ink text-white',
  }

  return <span className={classNames('inline-flex rounded-full px-3 py-1 text-xs font-medium', tones[tone], className)}>{children}</span>
}
