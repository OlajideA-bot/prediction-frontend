import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ number: '', pin: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await client.post('/api/prediction/login/user/', form)
      const token = res.data?.token || res.data?.access || res.data?.access_token
      if (!token) throw new Error('No token in response')
      login(token)
      navigate('/')
    } catch (err) {
      const data = err.response?.data
      if (data && typeof data === 'object') {
        const msgs = Object.values(data).flat().join(' ')
        setError(msgs || 'Login failed.')
      } else {
        setError('Invalid credentials. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--color-bg)' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">⚽</div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>Sign In</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Welcome back to PredictIQ
          </p>
        </div>

        <div className="rounded-xl p-8 shadow-md" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <div className="mb-5 rounded-lg p-3 text-sm" style={{ background: 'var(--color-accent-light)', color: 'var(--color-text)' }}>
            <strong>New here?</strong> You need to{' '}
            <Link to="/register" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
              register first
            </Link>
            . Note: the backend stores accounts in memory and resets on restart, so re-register if login fails after a while.
          </div>

          {error && (
            <div className="mb-4 rounded-lg p-3 text-sm" style={{ background: 'var(--color-danger-light)', color: 'var(--color-danger)' }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-text)' }}>
                Phone Number
              </label>
              <input
                name="number"
                type="text"
                required
                value={form.number}
                onChange={handleChange}
                placeholder="e.g. 08012345678"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-2"
                style={{
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-text)' }}>
                PIN
              </label>
              <input
                name="pin"
                type="password"
                required
                value={form.pin}
                onChange={handleChange}
                placeholder="Your PIN"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-2"
                style={{
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-2.5 rounded-lg text-sm font-semibold text-white disabled:opacity-60 transition-colors"
              style={{ background: 'var(--color-accent)' }}
              onMouseEnter={e => !loading && (e.target.style.background = 'var(--color-accent-hover)')}
              onMouseLeave={e => (e.target.style.background = 'var(--color-accent)')}
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
