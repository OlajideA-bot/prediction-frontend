import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import client from '../api/client'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import SleepWarning from '../components/SleepWarning'
import VipCard from '../components/VipCard'

export default function BetOfDay() {
  const navigate = useNavigate()
  const [pick, setPick] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    client.get('/api/prediction/bet_of_day/')
      .then(res => {
        const data = res.data
        if (Array.isArray(data)) {
          setPick(data[0] ?? null)
        } else if (data && typeof data === 'object') {
          const results = data.results ?? data.items
          if (Array.isArray(results)) {
            setPick(results[0] ?? null)
          } else {
            setPick(data)
          }
        }
      })
      .catch(err => {
        if (err.response?.status === 401) navigate('/login')
        else setError(err.response?.data?.detail || 'Failed to load bet of the day.')
      })
      .finally(() => setLoading(false))
  }, [navigate])

  return (
    <div>
      <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Bet of the Day</h2>
      {loading && <SleepWarning />}
      {loading && <Spinner message="Loading bet of the day…" />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && !pick && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <span className="text-5xl">🎯</span>
          <p style={{ color: 'var(--color-text-muted)' }} className="text-sm">No bet of the day available.</p>
        </div>
      )}
      {!loading && !error && pick && (
        <div className="max-w-lg">
          <VipCard item={pick} />
        </div>
      )}
    </div>
  )
}
