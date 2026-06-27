import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import client from '../api/client'
import Spinner from '../components/Spinner'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import SleepWarning from '../components/SleepWarning'

function TodayCard({ item }) {
  const prob = item.prediction_probability != null
    ? `${(parseFloat(item.prediction_probability) * 100).toFixed(0)}%`
    : null

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-2 shadow-sm"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
          {item.home_team} <span style={{ color: 'var(--color-text-muted)' }}>vs</span> {item.away_team}
        </span>
        {prob && (
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}
          >
            {prob}
          </span>
        )}
      </div>
      {item.prediction && (
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Tip: <strong style={{ color: 'var(--color-text)' }}>{item.prediction}</strong>
        </p>
      )}
      {item.date_time && (
        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          🗓 {new Date(item.date_time).toLocaleString()}
        </span>
      )}
    </div>
  )
}

export default function Today() {
  const navigate = useNavigate()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    client.get('/api/prediction/general/today/')
      .then(res => {
        const results = res.data?.results ?? res.data?.items ?? res.data
        setData(Array.isArray(results) ? results : [])
      })
      .catch(err => {
        if (err.response?.status === 401) {
          navigate('/login')
        } else {
          setError(err.response?.data?.detail || 'Failed to load today\'s predictions.')
        }
      })
      .finally(() => setLoading(false))
  }, [navigate])

  return (
    <div>
      <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Today's Predictions</h2>
      {loading && <SleepWarning />}
      {loading && <Spinner message="Loading today's picks…" />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && data.length === 0 && <EmptyState message="No predictions for today." />}
      {!loading && !error && data.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {data.map((item, i) => <TodayCard key={item.id ?? i} item={item} />)}
        </div>
      )}
    </div>
  )
}
