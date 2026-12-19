
import { createFileRoute } from '@tanstack/react-router'
import { createClient } from '../lib/supabase/server'

export const Route = createFileRoute('/auth/callback')({
    server: {
        handlers: {
            GET: async ({ request }) => {
                const url = new URL(request.url)
                const origin = url.origin

                const code = url.searchParams.get('code')
                const tokenHash = url.searchParams.get('token_hash')
                const type = url.searchParams.get('type')
                const next = url.searchParams.get('next')

                let redirectPath = '/?auth=verified#petition'

                let nextUrl: URL | null = null

                if (next) {
                    try {
                        nextUrl = new URL(next, origin)

                        if (nextUrl.origin === origin) {
                            redirectPath = `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`
                        } else {
                            nextUrl = null
                        }
                    } catch {
                        nextUrl = null
                    }
                }

                const redirect = (path: string) =>
                    Response.redirect(new URL(path, origin), 303)

                const errorRedirect = () =>
                    redirect('/?auth=verification_error#petition')

                try {
                    const supabase = createClient()

                    if (code) {
                        const { error } =
                            await supabase.auth.exchangeCodeForSession(code)

                        if (error) {
                            console.error('Auth code exchange failed:', error.message)
                            return errorRedirect()
                        }
                    } else if (tokenHash && type) {
                        const allowedTypes = [
                            'email',
                            'signup',
                            'invite',
                            'magiclink',
                            'recovery',
                            'email_change',
                        ] as const

                        if (!allowedTypes.includes(type as (typeof allowedTypes)[number])) {
                            return errorRedirect()
                        }

                        const { error } = await supabase.auth.verifyOtp({
                            token_hash: tokenHash,
                            type: type as (typeof allowedTypes)[number],
                        })

                        if (error) {
                            console.error('Email verification failed:', error.message)
                            return errorRedirect()
                        }
                    } else {
                        return errorRedirect()
                    }

                    // Create a petition signature for the requested signing flow.
                    const shouldSign =
                        (Boolean(code) || Boolean(tokenHash)) &&
                        nextUrl?.origin === origin &&
                        ['oauth', 'petition'].includes(
                            nextUrl.searchParams.get('auth') ?? '',
                        )

                    if (shouldSign) {
                        const { data: userData, error: userError } =
                            await supabase.auth.getUser()

                        if (userError || !userData.user) {
                            console.error('Could not retrieve authenticated user:', userError)
                            return redirect('/?auth=signature_error#petition')
                        }

                        // Detect country using Vercel's server-provided request header.
                        const detectedCountry =
                            request.headers.get('x-vercel-ip-country')?.trim().toUpperCase()

                        const countryCode =
                            detectedCountry && /^[A-Z]{2}$/.test(detectedCountry)
                                ? detectedCountry
                                : null

                        const { error: signatureError } = await supabase
                            .from('petition_signatures')
                            .insert({
                                user_id: userData.user.id,
                                country_code: countryCode,
                            })

                        if (signatureError) {
                            if (signatureError.code === '23505') {
                                return redirect('/?auth=already_signed#petition')
                            }

                            console.error(
                                'Petition signature failed:',
                                signatureError.message,
                            )

                            return redirect('/?auth=signature_error#petition')
                        }

                        return redirect('/?auth=signed#petition')
                    }

                    return redirect(redirectPath)
                } catch (error) {
                    console.error('Authentication callback error:', error)
                    return errorRedirect()
                }
            },
        },
    },
})
