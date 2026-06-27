import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import client from '../api/client'
import Spinner from '../components/Spinner'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Pagination from '../components/Pagination'
import SleepWarning from '../components/SleepWarning'
import VipCard from '../components/VipCard'

const PAGE_SIZE = 10

export default function Accumulator() {
  const navigate = useNavigate()
  const [data, setData] = useState({ items: [], count: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    setLoading(true)
    client.get('/api/prediction/accumulator/', { params: { page, page_size: PAGE_SIZE } })
      .then(res => {
        const results = res.data?.results ?? res.data?.items ?? res.data
        const count = res.data?.count ?? (Array.isArray(results) ? results.length : 0)
        setData({ items: Array.isArray(results) ? results : [], count })
      })
      .catch(err => {
        if (err.response?.status === 401) navigate('/login')
        else setError(err.response?.data?.detail || 'Failed to load accumulator predictions.')
      })
      .finally(() => setLoading(false))
  }, [page, navigate])

  return (
    <div>
      <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Accumulator</h2>
      {loading && <SleepWarning />}
      {loading && <Spinner message="Loading accumulator…" />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && data.items.length === 0 && <EmptyState message="No accumulator predictions available." />}
      {!loading && !error && data.items.length > 0 && (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.items.map((item, i) => <VipCard key={item.id ?? i} item={item} />)}
          </div>
          <Pagination page={page} pageSize={PAGE_SIZE} count={data.count} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
