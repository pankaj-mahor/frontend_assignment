/**
 * Page-based pagination. Receives total, page, size, onPageChange.
 */
export default function Pagination({ total = 0, page = 1, size = 9, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(total / size));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;
  const start = total === 0 ? 0 : (page - 1) * size + 1;
  const end = Math.min(page * size, total);

  if (total === 0) return null;

  return (
    <nav
      className="flex flex-wrap items-center justify-center gap-2 py-4"
      aria-label="Pagination"
    >
      <span className="mr-2 text-sm text-[var(--text)]">
        Showing {start}–{end} of {total}
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={!hasPrev}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm disabled:opacity-50"
          aria-label="First page"
        >
          First
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={!hasPrev}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm disabled:opacity-50"
          aria-label="Previous page"
        >
          Previous
        </button>
        <span className="px-2 text-sm text-[var(--text)]" aria-current="page">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNext}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm disabled:opacity-50"
          aria-label="Next page"
        >
          Next
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={!hasNext}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm disabled:opacity-50"
          aria-label="Last page"
        >
          Last
        </button>
      </div>
    </nav>
  );
}
