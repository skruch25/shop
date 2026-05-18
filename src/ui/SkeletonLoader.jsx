export function SkeletonLoader({ count = 4 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }, (_, index) => (
        <div className="animate-pulse" key={index}>
          <div className="h-[298px] rounded-figma bg-smoke" />
          <div className="mt-4 h-5 w-3/4 rounded bg-smoke" />
          <div className="mt-3 h-4 w-1/2 rounded bg-smoke" />
        </div>
      ))}
    </div>
  )
}
