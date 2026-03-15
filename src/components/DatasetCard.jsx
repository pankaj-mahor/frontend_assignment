/**
 * Reusable card for a single dataset. Used in both Grid and List views.
 */
const ASSET_BASE = 'https://api.datakeep.civicdays.in';

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

function logoUrl(logo) {
  if (!logo) return null;
  if (logo.startsWith('http')) return logo;
  return `${ASSET_BASE}${logo}`;
}

export default function DatasetCard({ dataset, variant = 'grid' }) {
  const isList = variant === 'list';
  const {
    title,
    description,
    tags = [],
    sectors = [],
    formats = [],
    geographies = [],
    organization,
    modified,
  } = dataset;

  const orgName = organization?.name ?? '—';
  const orgLogo = organization?.logo ? logoUrl(organization.logo) : null;

  return (
    <article
      className={`
        rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-left
        shadow-[var(--shadow)] transition hover:border-[var(--accent-border)]
        ${isList ? 'flex flex-row gap-4 md:gap-6' : 'flex flex-col'}
      `}
      aria-labelledby={`dataset-title-${dataset.id}`}
    >
      <div className={`flex flex-1 flex-col gap-2 ${isList ? 'min-w-0' : ''}`}>
        <div className="flex flex-wrap items-center gap-2">
          {orgLogo && (
            <img
              src={orgLogo}
              alt=""
              className="h-8 w-auto max-w-[120px] object-contain"
            />
          )}
          <span className="text-sm text-[var(--text)]">{orgName}</span>
        </div>
        <h2
          id={`dataset-title-${dataset.id}`}
          className="text-lg font-medium text-[var(--text-h)] line-clamp-2"
        >
          {title}
        </h2>
        {description && (
          <p className="text-sm text-[var(--text)] line-clamp-3">{description}</p>
        )}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--accent-bg)] px-2 py-0.5 text-xs text-[var(--accent)]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--text)]">
          {sectors.length > 0 && (
            <span>Sectors: {sectors.slice(0, 3).join(', ')}</span>
          )}
          {formats.length > 0 && (
            <span>Formats: {formats.join(', ')}</span>
          )}
          {geographies.length > 0 && (
            <span>Geography: {geographies.join(', ')}</span>
          )}
          {modified && (
            <span>Updated {formatDate(modified)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
