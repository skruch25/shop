import { Button } from './Button'

export function EmptyState({ title, message, action, to = '/' }) {
  return (
    <div className="figma-card grid min-h-[300px] place-items-center p-10 text-center">
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">{message}</p>
        <Button as="a" href={to} className="mt-7">{action}</Button>
      </div>
    </div>
  )
}
