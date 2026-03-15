import DatasetCard from './DatasetCard.jsx';

/**
 * Reusable List view for datasets. Receives data from parent (e.g. from useDatasets hook).
 */
export default function DatasetListView({
  results = [],
  isLoading,
  hasActiveFilters = false,
  onClearFilters,
}) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4" aria-busy="true" aria-live="polite">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--code-bg)]"
          />
        ))}
      </div>
    );
  }

  if (!results?.length) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-8 text-center text-[var(--text)]">
        <p className="mb-4">No datasets found. Try adjusting your filters or search.</p>
        {hasActiveFilters && onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            Clear all filters
          </button>
        )}
      </div>
    );
  }

  return (
    <ul
      className="flex flex-col gap-4"
      aria-label="Dataset results in list view"
    >
      {results.map((dataset) => (
        <li key={dataset.id}>
          <DatasetCard dataset={dataset} variant="list" />
        </li>
      ))}
    </ul>
  );
}
