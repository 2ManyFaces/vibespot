"use client";

interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function TablePagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: TablePaginationProps) {
  if (totalItems <= itemsPerPage) return null;

  const getPages = (): (number | 'ellipsis')[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | 'ellipsis')[] = [1];
    if (currentPage > 3) pages.push('ellipsis');
    for (let p = Math.max(2, currentPage - 1); p <= Math.min(totalPages - 1, currentPage + 1); p++) {
      pages.push(p);
    }
    if (currentPage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className="flex flex-col items-center justify-between gap-3 px-4 py-3.5 sm:flex-row sm:px-6 border-t border-[var(--border)] bg-[var(--bg-default)]/50">
      <div className="text-xs font-bold text-[var(--text-muted)] text-center sm:text-left">
        Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} entries
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-bold disabled:opacity-50 hover:bg-[var(--bg-elevated)] transition-all"
        >
          Prev
        </button>
        {getPages().map((page, idx) =>
          page === 'ellipsis' ? (
            <span key={`e-${idx}`} className="px-1.5 text-xs font-bold text-[var(--text-muted)]">…</span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`min-w-8 h-8 px-2 rounded-lg text-xs font-bold tabular-nums transition-all ${
                currentPage === page
                  ? 'bg-red-500 text-white'
                  : 'border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              {page}
            </button>
          )
        )}
        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-bold disabled:opacity-50 hover:bg-[var(--bg-elevated)] transition-all"
        >
          Next
        </button>
      </div>
    </div>
  );
}

