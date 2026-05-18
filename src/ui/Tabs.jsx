import { classNames } from '../utils/format'

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="border-b border-line">
      <div className="flex gap-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            className={classNames('whitespace-nowrap border-b-2 px-1 py-5 text-base font-medium transition', active === tab.value ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink')}
            type="button"
            onClick={() => onChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}
