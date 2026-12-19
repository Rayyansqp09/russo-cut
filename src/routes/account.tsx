
import { useEffect, useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import type { User } from '@supabase/supabase-js'
import { createClient } from '../lib/supabase/client'

export const Route = createFileRoute('/account')({
    component: AccountPage,
})

function AccountPage() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const supabase = createClient()

        async function loadUser() {
            const { data, error } = await supabase.auth.getUser()

            if (error || !data.user) {
                await navigate({ to: '/login' })
                return
            }

            setUser(data.user)
            setLoading(false)
        }

        loadUser()

        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((_event, session) => {
                if (!session) {
                    navigate({ to: '/login' })
                } else {
                    setUser(session.user)
                }
            })

        return () => subscription.unsubscribe()
    }, [navigate])

    async function handleLogout() {
        const supabase = createClient()
        await supabase.auth.signOut()
        await navigate({ to: '/login' })
    }

    if (loading) {
        return <main><p>Loading your account...</p></main>
    }

    if (!user) return null

    return (
        <main>
            <h1>Your Supporter Account</h1>

            <p>
                Welcome, {
                    user.user_metadata?.display_name || user.email
                }!
            </p>

            <p>Email: {user.email}</p>
            <p>
                Account status:{' '}
                {user.email_confirmed_at ? 'Verified' : 'Not verified'}
            </p>

            <button onClick={handleLogout}>
                Sign out
            </button>

            <p>
                <Link to="/">Return to campaign</Link>
            </p>
        </main>
    )
}
