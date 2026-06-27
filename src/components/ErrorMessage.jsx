export default function ErrorMessage({ message }) {
  return (
    <div
      className="rounded-lg p-4 text-sm"
      style={{ background: 'var(--color-danger-light)', color: 'var(--color-danger)', border: '1px solid var(--color-danger)' }}
    >
      ⚠️ {message}
    </div>
  )
}
