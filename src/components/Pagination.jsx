export default function Pagination({ page, pageSize, count, onPageChange }) {
  const totalPages = Math.ceil(count / pageSize) || 1

  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1.5 text-sm rounded-md font-medium disabled:opacity-40 transition-colors"
        style={{
          background: 'var(--color-surface-2)',
          color: 'var(--color-text)',
          border: '1px solid var(--color-border)',
        }}
      >
        ← Prev
      </button>
      <span className="text-sm px-3" style={{ color: 'var(--color-text-muted)' }}>
        Page {page} of {totalPages}
      </span>
      <button
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1.5 text-sm rounded-md font-medium disabled:opacity-40 transition-colors"
        style={{
          background: 'var(--color-surface-2)',
          color: 'var(--color-text)',
          border: '1px solid var(--color-border)',
        }}
      >
        Next →
      </button>
    </div>
  )
}
