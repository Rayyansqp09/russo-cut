
import { useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { createClient } from '../lib/supabase/client'

export const Route = createFileRoute('/reset-password')({
  component: ResetPasswordPage,
})

function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setMessage('')

    if (password.length < 8) {
      setMessage('Your password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Your passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const supabase = createClient()

      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        throw new Error(
          'Your reset session is missing or expired. Request a new reset link.'
        )
      }

      const { error } = await supabase.auth.updateUser({
        password,
      })

      if (error) throw error

      setSuccess(true)
      setMessage('Your password has been successfully updated.')
      setPassword('')
      setConfirmPassword('')
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to reset your password. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleContinue() {
    const supabase = createClient()
    await supabase.auth.signOut()
    await navigate({ to: '/login' })
  }

  return (
    <main>
      <h1>Reset your password</h1>
      <p>Choose a new password for your supporter account.</p>

      {!success ? (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="password">New password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <div>
            <label htmlFor="confirm-password">
              Confirm new password
            </label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Updating password...' : 'Update password'}
          </button>
        </form>
      ) : (
        <button onClick={handleContinue}>
          Continue to login
        </button>
      )}

      {message && <p role="status">{message}</p>}

      {!success && <Link to="/login">Back to login</Link>}
    </main>
  )
}
