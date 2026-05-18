import { classNames } from '../utils/format'

export function Card({ as: Component = 'div', className = '', children, ...props }) {
  return <Component className={classNames('figma-card', className)} {...props}>{children}</Component>
}
