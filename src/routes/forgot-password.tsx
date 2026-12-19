
import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { createClient } from '../lib/supabase/client'

export const Route = createFileRoute('/forgot-password')({
  component: ForgotPasswordPage,
})

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const supabase = createClient()

      const { error } = await supabase.auth.resetPasswordForEmail(
        email,
        {
          redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
        }
      )

      if (error) throw error

      setMessage(
        'If an account exists for that email, a password reset link will be sent. Please check your inbox.'
      )
    } catch {
      setMessage('Unable to send the reset email. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <h1>Forgot your password?</h1>
      <p>Enter your registered email address to receive a reset link.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send reset link'}
        </button>
      </form>

      {message && <p role="status">{message}</p>}

      <Link to="/login">Back to login</Link>
    </main>
  )
}
