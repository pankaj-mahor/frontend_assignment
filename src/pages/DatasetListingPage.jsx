import { useState, useCallback } from 'react';
import { useDatasets } from '../hooks/useDatasets.js';
import { useDebounce } from '../hooks/useDebounce.js';
import DatasetGridView from '../components/DatasetGridView.jsx';
import DatasetListView from '../components/DatasetListView.jsx';
import Filters from '../components/Filters.jsx';
import Pagination from '../components/Pagination.jsx';
import ViewToggle from '../components/ViewToggle.jsx';

const DEFAULT_SIZE = 9;
const SEARCH_DEBOUNCE_MS = 400;

const defaultFilters = {
  query: '',
  geography: '',
  sectors: '',
  tags: '',
  formats: '',
  sort: 'recent',
  order: 'desc',
  page: 1,
};

export default function DatasetListingPage() {
  const [queryInput, setQueryInput] = useState('');
  const [geography, setGeography] = useState('');
  const [sectors, setSectors] = useState('');
  const [tags, setTags] = useState('');
  const [formats, setFormats] = useState('');
  const [sort, setSort] = useState('recent');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');

  const queryDebounced = useDebounce(queryInput, SEARCH_DEBOUNCE_MS);

  const filters = {
    query: queryDebounced,
    geography,
    sectors,
    tags,
    formats,
    sort,
    order,
    page,
    size: DEFAULT_SIZE,
  };

  const { data, isLoading, isFetching, error } = useDatasets(filters);
  const results = data?.results ?? [];
  const total = data?.total ?? 0;
  const aggregations = data?.aggregations ?? {};
  const hasActiveFilters =
    queryInput ||
    geography ||
    sectors ||
    tags ||
    formats ||
    sort !== defaultFilters.sort ||
    order !== defaultFilters.order;

  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  const resetPageWhenFiltersChange = useCallback((setter) => (value) => {
    setter(value);
    setPage(1);
  }, []);

  const handleClearAllFilters = useCallback(() => {
    setQueryInput(defaultFilters.query);
    setGeography(defaultFilters.geography);
    setSectors(defaultFilters.sectors);
    setTags(defaultFilters.tags);
    setFormats(defaultFilters.formats);
    setSort(defaultFilters.sort);
    setOrder(defaultFilters.order);
    setPage(defaultFilters.page);
  }, []);

  return (
    <div className="flex min-h-[100svh] flex-col">
      <header className="border-b border-[var(--border)] px-4 py-4 text-left">
        <h1 className="text-2xl font-semibold text-[var(--text-h)] md:text-3xl">
          Dataset Listing
        </h1>
        <p className="mt-1 text-sm text-[var(--text)]">
          Search and filter datasets. Toggle between grid and list view.
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-6 p-4 lg:flex-row">
        <div className="w-full shrink-0 lg:w-64">
          <Filters
            query={queryInput}
            onQueryChange={resetPageWhenFiltersChange(setQueryInput)}
            geography={geography}
            onGeographyChange={resetPageWhenFiltersChange(setGeography)}
            sectors={sectors}
            onSectorsChange={resetPageWhenFiltersChange(setSectors)}
            tags={tags}
            onTagsChange={resetPageWhenFiltersChange(setTags)}
            formats={formats}
            onFormatsChange={resetPageWhenFiltersChange(setFormats)}
            sort={sort}
            onSortChange={resetPageWhenFiltersChange(setSort)}
            order={order}
            onOrderChange={resetPageWhenFiltersChange(setOrder)}
            aggregations={aggregations}
          />
        </div>

        <main className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
            {(isLoading || isFetching) && (
              <span className="text-sm text-[var(--text)]" aria-live="polite">
                Loading…
              </span>
            )}
          </div>

          {error && (
            <div
              className="mb-4 rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-left text-red-700 dark:text-red-300"
              role="alert"
            >
              <p>Failed to load datasets. Please try again.</p>
            </div>
          )}

          {viewMode === 'grid' ? (
            <DatasetGridView
              results={results}
              isLoading={isLoading}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearAllFilters}
            />
          ) : (
            <DatasetListView
              results={results}
              isLoading={isLoading}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearAllFilters}
            />
          )}

          <Pagination
            total={total}
            page={page}
            size={DEFAULT_SIZE}
            onPageChange={handlePageChange}
          />
        </main>
      </div>
    </div>
  );
}
