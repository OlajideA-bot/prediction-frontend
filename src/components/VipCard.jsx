export default function VipCard({ item }) {
  const prob = item.probability != null
    ? `${(parseFloat(item.probability) * 100).toFixed(0)}%`
    : null

  const homeName = item.home_name || item.home_team
  const awayName = item.away_name || item.away_team

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
    >
      {(item.competition_name || item.competition_country) && (
        <div className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--color-accent)' }}>
          {[item.competition_country, item.competition_name].filter(Boolean).join(' · ')}
        </div>
      )}

      <div className="flex items-center gap-3">
        {item.home_logo && (
          <img src={item.home_logo} alt={homeName} className="w-8 h-8 object-contain rounded" onError={e => { e.target.style.display = 'none' }} />
        )}
        <span className="font-semibold text-sm flex-1" style={{ color: 'var(--color-text)' }}>
          {homeName} <span style={{ color: 'var(--color-text-muted)' }}>vs</span> {awayName}
        </span>
        {item.away_logo && (
          <img src={item.away_logo} alt={awayName} className="w-8 h-8 object-contain rounded" onError={e => { e.target.style.display = 'none' }} />
        )}
      </div>

      {item.label && (
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Tip: <strong style={{ color: 'var(--color-text)' }}>{item.label}</strong>
        </p>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        {prob && (
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}
          >
            {prob} probability
          </span>
        )}
        {item.odds != null && (
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: 'var(--color-surface-2)', color: 'var(--color-text-muted)' }}
          >
            Odds: {item.odds}
          </span>
        )}
      </div>
    </div>
  )
}
