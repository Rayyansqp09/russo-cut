
import { useState } from 'react'
import {
    createFileRoute,
    Link,
    useNavigate,
} from '@tanstack/react-router'
import { createClient } from '../lib/supabase/client'

export const Route = createFileRoute('/login')({
    component: LoginPage,
})

function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    async function handleLogin(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            const supabase = createClient()

            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) throw error

            await navigate({ to: '/account' })
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : 'Login failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <main>
            <h1>Welcome back</h1>
            <p>Sign in to your campaign supporter account.</p>

            <form onSubmit={handleLogin}>
                <div>
                    <label htmlFor="email">Email address</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign in'}
                </button>
            </form>

            {message && <p role="alert">{message}</p>}

            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>

            <p>
                <Link to="/forgot-password">Forgot your password?</Link>
            </p>
        </main>
    )
}
