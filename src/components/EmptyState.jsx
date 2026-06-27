export default function EmptyState({ message = 'No items found.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <span className="text-5xl">📭</span>
      <p style={{ color: 'var(--color-text-muted)' }} className="text-sm">{message}</p>
    </div>
  )
}
