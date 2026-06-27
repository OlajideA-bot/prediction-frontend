export default function SleepWarning() {
  return (
    <div
      className="rounded-lg p-4 mb-6 text-sm flex items-start gap-3"
      style={{ background: 'var(--color-accent-light)', border: '1px solid var(--color-accent)', color: 'var(--color-text)' }}
    >
      <span className="text-lg leading-none">💤</span>
      <div>
        <strong>Server warming up</strong> — This app runs on a free-tier backend that sleeps after inactivity.
        The first request may take up to a minute. Please wait — it will wake up automatically.
      </div>
    </div>
  )
}
