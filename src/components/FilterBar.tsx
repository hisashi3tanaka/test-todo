import type { Filter } from '../types';

interface Props {
  filter: Filter;
  activeCount: number;
  completedCount: number;
  onFilterChange: (f: Filter) => void;
  onClearCompleted: () => void;
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all',       label: 'All' },
  { value: 'active',    label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function FilterBar({ filter, activeCount, completedCount, onFilterChange, onClearCompleted }: Props) {
  return (
    <div className="filter-bar">
      <span className="item-count">
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>
      <div className="filters">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`filter-btn${filter === f.value ? ' active' : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="clear-btn" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </div>
  );
}
