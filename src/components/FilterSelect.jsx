/**
 * Reusable select for a single filter. Options from aggregations.
 */
export default function FilterSelect({
  id,
  label,
  value,
  onChange,
  options = {},
  placeholder = 'All',
}) {
  const entries = Object.entries(options).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0));

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-[var(--text-h)]">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
        aria-label={label}
      >
        <option value="">{placeholder}</option>
        {entries.map(([key, count]) => (
          <option key={key} value={key}>
            {key}
            {typeof count === 'number' && count > 1 ? ` (${count})` : ''}
          </option>
        ))}
      </select>
    </div>
  );
}
