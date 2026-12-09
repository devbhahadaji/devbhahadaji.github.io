import { LayoutGroup, m } from 'motion/react'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'app', label: 'App' },
  { id: 'completed', label: 'Completed' },
  { id: 'working on it', label: 'In progress' },
]

export function ProjectFilters({ active, onChange }) {
  return (
    <LayoutGroup>
      <div className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const isActive = active === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => onChange(filter.id)}
              className="focus-ring relative rounded-full px-3.5 py-1.5 text-sm"
            >
              {isActive ? (
                <m.span
                  layoutId="project-filter-pill"
                  className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              ) : (
                <span className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--glass)]" />
              )}
              <span
                className={`relative z-10 ${
                  isActive ? 'font-medium text-[#041018]' : 'text-[var(--muted)]'
                }`}
              >
                {filter.label}
              </span>
            </button>
          )
        })}
      </div>
    </LayoutGroup>
  )
}
