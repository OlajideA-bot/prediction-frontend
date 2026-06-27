import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import client from '../api/client'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ number: '', pin: '', confirm_pin: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (form.pin !== form.confirm_pin) {
      setError('PINs do not match.')
      return
    }
    setLoading(true)
    try {
      await client.post('/api/prediction/create/user/', {
        number: form.number,
        pin: form.pin,
        confirm_pin: form.confirm_pin,
      })
      setSuccess(true)
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      const data = err.response?.data
      if (data && typeof data === 'object') {
        const msgs = Object.values(data).flat().join(' ')
        setError(msgs || 'Registration failed.')
      } else {
        setError('Registration failed. Please try again.')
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
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>Create Account</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-medium" style={{ color: 'var(--color-accent)' }}>
              Sign in
            </Link>
          </p>
        </div>

        <div className="rounded-xl p-8 shadow-md" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          {success && (
            <div className="mb-4 rounded-lg p-3 text-sm text-center" style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}>
              ✅ Account created! Redirecting to login…
            </div>
          )}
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
                placeholder="Choose a PIN"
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
                Confirm PIN
              </label>
              <input
                name="confirm_pin"
                type="password"
                required
                value={form.confirm_pin}
                onChange={handleChange}
                placeholder="Repeat your PIN"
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
              {loading ? 'Creating account…' : 'Register'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
