/**
 * Toggle between Grid and List view. viewMode: 'grid' | 'list'
 */
export default function ViewToggle({ viewMode, onViewModeChange }) {
  return (
    <div
      className="flex rounded-lg border border-[var(--border)] p-0.5"
      role="group"
      aria-label="View mode"
    >
      <button
        type="button"
        onClick={() => onViewModeChange('grid')}
        className={`rounded-md px-3 py-1.5 text-sm transition ${
          viewMode === 'grid'
            ? 'bg-[var(--accent)] text-white'
            : 'text-[var(--text)] hover:bg-[var(--code-bg)]'
        }`}
        aria-pressed={viewMode === 'grid'}
        aria-label="Grid view"
      >
        Grid
      </button>
      <button
        type="button"
        onClick={() => onViewModeChange('list')}
        className={`rounded-md px-3 py-1.5 text-sm transition ${
          viewMode === 'list'
            ? 'bg-[var(--accent)] text-white'
            : 'text-[var(--text)] hover:bg-[var(--code-bg)]'
        }`}
        aria-pressed={viewMode === 'list'}
        aria-label="List view"
      >
        List
      </button>
    </div>
  );
}
