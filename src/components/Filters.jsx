import FilterSelect from './FilterSelect.jsx';

/**
 * All filters for the dataset listing. Controlled by parent; options from aggregations.
 */
export default function Filters({
  query,
  onQueryChange,
  geography,
  onGeographyChange,
  sectors,
  onSectorsChange,
  tags,
  onTagsChange,
  formats,
  onFormatsChange,
  sort,
  onSortChange,
  order,
  onOrderChange,
  aggregations = {},
}) {
  const geographies = aggregations.geographies ?? {};
  const sectorsOpts = aggregations.sectors ?? {};
  const tagsOpts = aggregations.tags ?? {};
  const formatsOpts = aggregations.formats ?? {};

  return (
    <aside
      className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
      aria-label="Filter datasets"
    >
      <div className="mb-4">
        <label htmlFor="search-query" className="text-sm font-medium text-[var(--text-h)]">
          Search
        </label>
        <input
          id="search-query"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="e.g. Floods"
          className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] placeholder:text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
          aria-label="Search keyword"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <FilterSelect
          id="filter-geography"
          label="Geography"
          value={geography}
          onChange={onGeographyChange}
          options={geographies}
          placeholder="All geographies"
        />
        <FilterSelect
          id="filter-sectors"
          label="Sectors"
          value={sectors}
          onChange={onSectorsChange}
          options={sectorsOpts}
          placeholder="All sectors"
        />
        <FilterSelect
          id="filter-tags"
          label="Tags"
          value={tags}
          onChange={onTagsChange}
          options={tagsOpts}
          placeholder="All tags"
        />
        <FilterSelect
          id="filter-formats"
          label="Formats"
          value={formats}
          onChange={onFormatsChange}
          options={formatsOpts}
          placeholder="All formats"
        />
        <FilterSelect
          id="filter-sort"
          label="Sort by"
          value={sort}
          onChange={onSortChange}
          options={{ recent: '', alphabetical: '' }}
          placeholder="Sort"
        />
        <FilterSelect
          id="filter-order"
          label="Order"
          value={order}
          onChange={onOrderChange}
          options={{ asc: '', desc: '' }}
          placeholder="Order"
        />
      </div>
    </aside>
  );
}
