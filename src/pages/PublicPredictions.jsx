import { useEffect, useState, useCallback } from 'react'
import client from '../api/client'
import Spinner from '../components/Spinner'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Pagination from '../components/Pagination'
import SleepWarning from '../components/SleepWarning'

const PAGE_SIZE = 10

function PredictionCard({ item }) {
  const prob = item.prediction_probability != null
    ? `${(parseFloat(item.prediction_probability) * 100).toFixed(0)}%`
    : null

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow"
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
      <div className="flex items-center justify-between text-xs mt-1 flex-wrap gap-2" style={{ color: 'var(--color-text-muted)' }}>
        {item.date_time && <span>🗓 {new Date(item.date_time).toLocaleString()}</span>}
        <span>
          {item.is_finished
            ? item.result_score
              ? `✅ Finished — ${item.result_score}`
              : '✅ Finished'
            : '🕐 Upcoming'}
        </span>
      </div>
    </div>
  )
}

export default function PublicPredictions() {
  const [data, setData] = useState({ items: [], count: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [firstLoad, setFirstLoad] = useState(true)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = { page, page_size: PAGE_SIZE }
      if (search) params.search = search
      const res = await client.get('/api/prediction/general/', { params })
      const results = res.data?.results ?? res.data?.items ?? res.data ?? []
      const count = res.data?.count ?? (Array.isArray(results) ? results.length : 0)
      setData({ items: Array.isArray(results) ? results : [], count })
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load predictions.')
    } finally {
      setLoading(false)
      setFirstLoad(false)
    }
  }, [page, search])

  useEffect(() => { fetchData() }, [fetchData])

  function handleSearch(e) {
    e.preventDefault()
    setSearch(searchInput)
    setPage(1)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>Public Predictions</h2>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search team, league…"
            className="px-3 py-1.5 text-sm rounded-lg outline-none"
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)',
              minWidth: 180,
            }}
          />
          <button
            type="submit"
            className="px-4 py-1.5 text-sm rounded-lg font-medium text-white"
            style={{ background: 'var(--color-accent)' }}
          >
            Search
          </button>
        </form>
      </div>

      {firstLoad && <SleepWarning />}

      {loading && <Spinner message="Loading predictions…" />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && data.items.length === 0 && <EmptyState message="No predictions found." />}
      {!loading && !error && data.items.length > 0 && (
        <>
          <div className="text-xs mb-3" style={{ color: 'var(--color-text-muted)' }}>
            {data.count} prediction{data.count !== 1 ? 's' : ''} found
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.items.map((item, i) => (
              <PredictionCard key={item.id ?? i} item={item} />
            ))}
          </div>
          <Pagination page={page} pageSize={PAGE_SIZE} count={data.count} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
