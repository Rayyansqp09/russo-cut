
import { createClient } from './client'

export async function signInWithGoogle() {
  const supabase = createClient()

  const redirectTo =
    `${window.location.origin}/auth/callback?next=` +
    encodeURIComponent('/?auth=oauth#petition')

  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
    },
  })

  if (error) {
    throw error
  }
}
